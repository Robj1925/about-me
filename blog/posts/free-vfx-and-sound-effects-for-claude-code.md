---
title: "Free VFX and Sound Effects for Claude Code: Setup Guide"
date: "2026-12-06"
excerpt: "Two free libraries for Claude Code: 101 video effects and 7,863 CC0 sound effects. Install both, then ask Claude for a transition and the sound that goes with it."
thumbnail: "assets/images/blog-thumbnails/free-vfx-and-sound-effects-for-claude-code.jpg"
tags:
  - Claude Code
  - Claude Skills
  - Video Editing
  - Sound Effects
  - Free Tools
guide: true
---

This page is the setup guide for the two free libraries from my video: the VFX library and the sound effect library.

Cut, caption and finish your videos with AI in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- VFX repo: [github.com/Robj1925/vfx-for-claude-code](https://github.com/Robj1925/vfx-for-claude-code)
- VFX gallery (every effect playing): [robj1925.github.io/vfx-for-claude-code](https://robj1925.github.io/vfx-for-claude-code/)
- Sound effect repo: [github.com/Robj1925/free-sfx-library](https://github.com/Robj1925/free-sfx-library)
- Sound effect browser (play every sound): [robj1925.github.io/free-sfx-library](https://robj1925.github.io/free-sfx-library/)

## What they are

- **VFX for Claude Code:** 101 video effects as Python code: 16 transitions, 45 animated titles and 40 looks and overlays. Name an effect, tell Claude where it goes, and Claude renders it on your own clip.
- **Free SFX Library:** 7,863 sound effects from 13 open source sets. Every file is CC0, public domain or Unlicense, so you can use them in any video, client work included, with no credit line.

## Setup guide

You need a Mac, Claude Code, Python 3.9 or newer and ffmpeg. The VFX effects that cut out a person also need the Xcode Command Line Tools.

1. Install ffmpeg and the command line tools (skip what you already have):

```bash
brew install ffmpeg
xcode-select --install
```

2. Install the VFX library and its skill:

```bash
git clone https://github.com/Robj1925/vfx-for-claude-code.git
cd vfx-for-claude-code
pip3 install -r requirements.txt
./install.sh
```

3. Install the sound effect skill (no clone needed, it downloads only the sounds it picks):

```bash
mkdir -p ~/.claude/skills/free-sfx && cd ~/.claude/skills/free-sfx && \
curl -fsSLO https://raw.githubusercontent.com/Robj1925/free-sfx-library/main/skills/free-sfx/SKILL.md && \
curl -fsSLO https://raw.githubusercontent.com/Robj1925/free-sfx-library/main/skills/free-sfx/find_sound.py
```

4. Restart Claude Code and open the folder with your video.

## How to use them together

Ask for the transition and the sound in one prompt:

```text
Add the film burn transition between intro.mov at 3 s and talk.mov at 0 s, with a cinematic riser that lands on the cut.
```

These are the four pairs from my video:

| Transition (VFX ID) | Sound (search word) |
|---|---|
| T13 Film burn | `film riser` |
| T03 Blur blink | `whoosh` |
| T06 White flash | `camera shutter` |
| T09 Paper collage | `paper tear` |

Claude makes a short preview of the effect first and the full version when you are happy with it.

## More detail

- [VFX for Claude Code setup guide](https://automatewithrobby.fyi/blog/vfx-for-claude-code-101-free-video-effects.html)
- [Free SFX Library setup guide](https://automatewithrobby.fyi/blog/free-cc0-sound-effects-library-setup-guide.html)
