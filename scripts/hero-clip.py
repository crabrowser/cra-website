"""Makes public/hero/ (the "hero" A/B test's side b): cuts the hero loop from take r9 (12 Nov, real Cra): the browsing part, waits sped up as in the reel's edit.py,
cropped to the window, with a crossfade from the end into the start so the loop has no jump."""
import os, subprocess, sys

# The recording isn't in this repo: pass its path as CRA_HERO_TAKE (take r9 of the cra-mkbhd-take reel).
SRC = os.environ.get("CRA_HERO_TAKE") or sys.exit("Set CRA_HERO_TAKE to the take's .mov")
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public", "hero")
MASTER = sys.argv[1] if len(sys.argv) > 1 else "/tmp/cra-hero-master.mp4"
# (from, to, speed) in take time: from crabrowser.app in Studio (after ⌃1; the other spaces' tabs never painted in
# this fresh profile) through ⌘T, Hacker News, Peek and Split View. The only gaps are the fresh profile's black first
# paints (62.05–62.76, 68.46–68.90, 74.1–74.65, 80.8–82.2), measured with blackframe and 0.1 s contact sheets.
SEGMENTS = [
    (55.2, 56.6, 1.5),   # the site in Studio
    (56.6, 62.0, 1.5),   # ⌘T, "hacker", ↓, Return
    (62.8, 68.4, 1.3),   # Hacker News, click the top story
    (68.95, 73.6, 1.3),  # Peek, Esc
    (73.6, 74.05, 1.4),  # ⌃⇧=
    (74.7, 80.75, 1.4),  # the split's command bar, github.com/VictorKildahl/cra, Return
    (82.2, 84.1, 1.0),   # the split, GitHub painted
]
CROP = "crop=2804:1764:327:125"  # the window at 2x, its 1 px edge included
D = 0.5

L = sum((b - a) / s for a, b, s in SEGMENTS)
n = len(SEGMENTS)
fc = f"[0:v]{CROP},split={n}" + "".join(f"[c{i}]" for i in range(n)) + ";"
for i, (a, b, s) in enumerate(SEGMENTS):
    fc += f"[c{i}]trim=start={a}:end={b},setpts=(PTS-STARTPTS)/{s},fps=60[s{i}];"
fc += "".join(f"[s{i}]" for i in range(n)) + f"concat=n={n}:v=1:a=0,split[m1][m2];"
fc += f"[m1]trim=start={D},setpts=PTS-STARTPTS[A];[m2]trim=end={D},setpts=PTS-STARTPTS[B];"
fc += f"[A][B]xfade=transition=fade:duration={D}:offset={L - 2 * D:.4f},format=yuv420p[v]"

def run(*args):
    subprocess.run(["ffmpeg", "-v", "error", "-y", *args], check=True)

run("-i", SRC, "-filter_complex", fc, "-map", "[v]", "-c:v", "libx264", "-preset", "slow", "-crf", "12", "-an", MASTER)
common = ["-c:v", "libx264", "-preset", "slow", "-profile:v", "high", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an"]
run("-i", MASTER, "-vf", "scale=2240:1410:flags=lanczos", "-crf", "24", *common, f"{OUT}/cra-take-2240.mp4")
run("-i", MASTER, "-vf", "scale=1280:806:flags=lanczos", "-crf", "25", *common, f"{OUT}/cra-take-1280.mp4")
run("-i", MASTER, "-frames:v", "1", "-vf", "scale=2240:1410:flags=lanczos", "-q:v", "4", f"{OUT}/cra-take-poster.jpg")
print(f"loop {L - D:.2f} s")
