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
#       CROP=w:h:x:y crops first (pixels of the recording); DENSITY=1|1.5|2 is
#       pixels per CSS pixel on the page (2 for Retina captures, the default);
#       FPS=120 keeps a 120 fps recording's frames (default 60).
#
# Clips are H.264, silent, at most 1520 px wide (the 760 pt column at 2x) and 60 fps
# (or 120 with FPS=120, for pointer and drag clips recorded at 120).
# Keep them under ~8 s and ~2 MB: they loop.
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
          height: $h,${DENSITY:+
          density: $DENSITY,}
        },
EOF
