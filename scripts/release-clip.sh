#!/usr/bin/env bash
# Turns a screen recording into a release-notes clip.
#
#   scripts/release-clip.sh record <pid> <seconds> <out.mov>
#       Records the front window of process <pid> (a running Cra) for <seconds>.
#       Anything covering the window is recorded too, so bring it to the front.
#
#   scripts/release-clip.sh <version> <name> <recording> [from] [to]
#       Encodes <recording> (a .mov from `record`, ⇧⌘5 or QuickTime; or a .png)
#       into public/releases/<version>/<name>.mp4 + .jpg poster, trimmed to
#       [from, to] seconds, and prints the `media` entry for releases.ts.
#       CROP=w:h:x:y crops first (pixels of the recording); FPS=120 keeps a
#       120 fps recording's frames (default 60).
#
# Clips are H.264, silent, at most 1520 px wide and 60 fps (or 120 with FPS=120, for
# pointer and drag clips recorded at 120). Keep them under ~8 s and ~2 MB: they loop.
#
# Shape: the release page shows each clip on an 11:7 stage, the shape of the clip
# window (1100 x 700 pt, 2200 x 1400 px recorded, 1520 x 967 encoded). Record the
# whole window. A recording or CROP that isn't landscape 1.5-1.65:1, or comes out
# under 1400 px wide, is refused; so is DENSITY other than 2. The same rules are in
# src/content/release-media-rules.ts, which fails the build for a newer release.
set -euo pipefail

root="$(cd "$(dirname "$0")/.." && pwd)"

if [[ "${1:-}" == "record" ]]; then
  pid="$2" seconds="$3" out="$4"
  rect="$(osascript -e "tell application \"System Events\" to tell (first process whose unix id is $pid)
    set {x, y} to position of window 1
    set {w, h} to size of window 1
    return (x as text) & \",\" & (y as text) & \",\" & (w as text) & \",\" & (h as text)
  end tell")"
  echo "Recording window at $rect for ${seconds}s…" >&2
  screencapture -x -v -V "$seconds" -R "$rect" "$out"
  echo "$out"
  exit 0
fi

if [[ $# -lt 3 ]]; then
  sed -n '2,15p' "$0" | sed 's/^# \{0,1\}//'
  exit 1
fi

version="$1" name="$2" input="$3" from="${4:-}" to="${5:-}"

# The shape the clip will have, checked before anything is encoded.
if [[ -n "${DENSITY:-}" && "$DENSITY" != 2 ]]; then
  echo "DENSITY=$DENSITY: release clips are Retina captures of the whole window, density 2." >&2
  exit 1
fi
if [[ -n "${CROP:-}" ]]; then
  cw="${CROP%%:*}" rest="${CROP#*:}" ch="${rest%%:*}"
else
  dims_in="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$input")"
  cw="${dims_in%x*}" ch="${dims_in#*x}"
fi
if ! awk -v w="$cw" -v h="$ch" 'BEGIN { r = w / h; ow = (w < 1520 ? w : 1520); exit !(r >= 1.5 && r <= 1.65 && ow >= 1400) }'; then
  echo "$input${CROP:+ cropped to $CROP} is ${cw} x ${ch}: release clips are landscape 1.5-1.65:1 and at least" >&2
  echo "1400 px wide, so they fill the release page's 11:7 stage. Record the whole clip window" >&2
  echo "(1100 x 700 pt), or crop to 11:7 (for example CROP=2200:1400:0:0) without zooming in." >&2
  exit 1
fi
dir="$root/public/releases/$version"
mkdir -p "$dir"
url="/releases/$version"
scale="${CROP:+crop=$CROP,}scale='min(1520,iw)':-2:flags=lanczos"

size() { ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$1"; }

case "$input" in
  *.png | *.jpg | *.jpeg)
    ffmpeg -v error -y -i "$input" -vf "$scale" "$dir/$name.png"
    dims="$(size "$dir/$name.png")"
    src="$url/$name.png" poster_line=""
    ;;
  *)
    trim=()
    [[ -n "$from" ]] && trim+=(-ss "$from")
    [[ -n "$to" ]] && trim+=(-to "$to")
    ffmpeg -v error -y ${trim[@]+"${trim[@]}"} -i "$input" -an \
      -vf "fps=${FPS:-60},$scale,format=yuv420p" \
      -c:v libx264 -preset slow -crf 24 -tune animation -movflags +faststart \
      "$dir/$name.mp4"
    ffmpeg -v error -y -i "$dir/$name.mp4" -frames:v 1 -q:v 3 "$dir/$name.jpg"
    dims="$(size "$dir/$name.mp4")"
    src="$url/$name.mp4" poster_line="
          poster: \"$url/$name.jpg\","
    ;;
esac

w="${dims%x*}" h="${dims#*x}"
echo "Wrote $dir ($(du -sh "$dir/$name".* | awk '{print $1}' | paste -sd ' ' -))" >&2
cat <<EOF
        media: {
          src: "$src",$poster_line
          alt: "TODO: what the clip shows",
          width: $w,
          height: $h,
        },
EOF
