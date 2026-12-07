---
title: "Free SFX Library Setup Guide: 7,863 CC0 Sound Effects for Claude Code"
date: "2026-12-06"
excerpt: "One free library of 7,863 sound effects from 13 open source sets, every file CC0 or public domain, plus a Claude Code skill that finds and downloads the right sound for your edit."
thumbnail: "assets/images/blog-thumbnails/free-cc0-sound-effects-library-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - Sound Effects
  - Video Editing
  - Free Tools
guide: true
---

This page is the setup guide for the Free SFX Library and its Claude Code skill, from my video.

Get the Claude Code skills that edit my Shorts in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/Robj1925/free-sfx-library](https://github.com/Robj1925/free-sfx-library)
- Browse and play every sound: [robj1925.github.io/free-sfx-library](https://robj1925.github.io/free-sfx-library/)
- License notes and authors: [LICENSE-NOTES.md](https://github.com/Robj1925/free-sfx-library/blob/main/LICENSE-NOTES.md)

## What it is

I went through the free sound effect repos on GitHub, checked the license of each one in its own repository, and put the best 13 into one library.

- 7,863 audio files, about 2 GB, about 59 hours of audio
- Every file is CC0 1.0, public domain or Unlicense
- 29 exact duplicates removed
- Whooshes, hits, risers, UI clicks, foley, ambience, game sounds, music beds and more

CC0 means you can use the sounds in YouTube videos, games, apps, ads and client work, change them and share them again. You do not need to ask anyone, and you do not need a credit line.

## Setup guide

You need Claude Code and Python 3. You do not need to clone the repo: the skill downloads the catalog (1.4 MB) and only the sounds it picks.

1. Install the skill. In your terminal:

```bash
mkdir -p ~/.claude/skills/free-sfx && cd ~/.claude/skills/free-sfx && \
curl -fsSLO https://raw.githubusercontent.com/Robj1925/free-sfx-library/main/skills/free-sfx/SKILL.md && \
curl -fsSLO https://raw.githubusercontent.com/Robj1925/free-sfx-library/main/skills/free-sfx/find_sound.py
```

2. Restart Claude Code, open your video project folder, and ask for a sound. This is the prompt from my video:

```text
Put a fast whoosh on every cut in this video.
```

3. Claude Code searches the library, downloads the best match into your project, and places it on the cuts for you. It tells you the file names it used.

The script also runs on its own:

```bash
python3 ~/.claude/skills/free-sfx/find_sound.py search whoosh fast --max 1.5
python3 ~/.claude/skills/free-sfx/find_sound.py get 1 --out ./sfx
```

Good starting words: `whoosh` for cuts, `impact` or `hit` for text landing, `riser` before a reveal, `click` or `pop` for UI, `ambience` for a room bed.

## Watch out

- Credit is optional, but the authors are listed in LICENSE-NOTES.md if you want to thank them.
- Nothing in the library has a CC BY, CC BY SA or NC license, and nothing comes from Mixkit or Pixabay. If you add sounds from other places, check their license yourself.

Sources: the README, CATALOG.csv and LICENSE-NOTES.md of the [Free SFX Library](https://github.com/Robj1925/free-sfx-library), December 6, 2026.
