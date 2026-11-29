---
title: "VFX for Claude Code: 101 Free Video Effects Setup Guide"
date: "2026-11-29"
excerpt: "A free GitHub repo of 101 video effects as Python code. Give it to Claude Code, name an effect, say where it goes, and Claude adds it to your video."
thumbnail: "assets/images/blog-thumbnails/vfx-for-claude-code-101-free-video-effects.jpg"
tags:
  - Claude Code
  - Claude Skills
  - Video Editing
  - Open Source
  - Free Tools
guide: true
---


Get the Claude Code skills and workflows I use to edit my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/Robj1925/vfx-for-claude-code](https://github.com/Robj1925/vfx-for-claude-code)
- Gallery (every effect playing, with a search box): [robj1925.github.io/vfx-for-claude-code](https://robj1925.github.io/vfx-for-claude-code/)

## What it is

I made a free GitHub repo with 101 video effects: 16 transitions, 45 animated titles and 40 looks and overlays. Each effect is plain Python code. You give the repo to Claude Code, and Claude applies the effects to your own videos.

You do not need After Effects, Premiere or plugins. All you do is name the effect and tell Claude where it goes in the video. Claude finds the effect, runs it on your clip, makes a short preview and gives you a normal MP4 to drop into any editor.

I rebuilt every effect frame by frame from real short form edits, so the timing and the number of frames match the edits they came from.

## Setup guide

You need a Mac, Python 3.9 or newer and ffmpeg. The effects that cut out a person also need the Xcode Command Line Tools.

1. Install ffmpeg and the command line tools (skip what you already have):

```bash
brew install ffmpeg
xcode-select --install
```

2. Get the repo and install the two Python packages (numpy and Pillow):

```bash
git clone https://github.com/Robj1925/vfx-for-claude-code.git
cd vfx-for-claude-code
pip3 install -r requirements.txt
```

3. Add the Claude Code skill. This links the repo into `~/.claude/skills`:

```bash
./install.sh
```

4. Restart Claude Code and check that it sees the library:

```text
Which effects do you have for a hook?
```

## How to use it

Open Claude Code in the folder with your video. Name the effect and the moment:

```text
Add the film burn transition between intro.mov at 3 s and talk.mov at 0 s.
Put a glint title that says Biggest Mistake on the first 2 seconds of hook.mov.
Add the glow transition between intro.mov at 3.2 s and broll.mov at 0.5 s.
```

You can use the name from the gallery, the ID (like T13 or TX44), or describe the look in your own words ("the yellow text that zooms behind me"). Claude searches the catalog, renders a 2 to 3 second preview first, and makes the full version when you are happy with it.

To find an effect without Claude, search the catalog from the repo folder:

```bash
python3 find.py glow
python3 find.py --all
```

## The 12 effects in my video

1. Paper Collage: the next shots arrive as paper pieces under a creased texture.
2. Glitch Smear: the shot breaks into slices, white blocks and a grainy smear, then cuts.
3. Spin Match: round shots cut every 3 frames while the whole stack spins and grows.
4. Film Burn: a red edge and a white wedge burn into the next shot.
5. Step In: your outline appears as a flat silhouette, then you step into the shot.
6. White Flash: your outline flashes warm white and fades into full colour.
7. Color Bars: a hard cut to jittering TV colour bars, then the next shot.
8. Flicker Cut: the two shots flicker back and forth for a few frames, then cut.
9. Swing Card: the shot swings in as a 3D card, shakes, then slides away.
10. Behind Head: glowing caps rise behind your head.
11. Highlighter: an article zooms in and marker yellow writes on behind the title.
12. Graph Paper: a sliding graph paper background with your clip in a card.

## Watch out

- It runs on macOS only. The fonts and the person cut out use Apple system tools.
- The effects render video only. Keep your original audio track under the new clip in your editor.
- Renders use the CPU and take about 0.1 to 1 second per frame, so start with short previews.
- The default output is vertical 1080x1920 at 30 fps. For landscape, ask Claude for 1920x1080 (the timings are tuned for vertical).
- The repo and the effects are free. Claude Code needs a paid Claude plan.
