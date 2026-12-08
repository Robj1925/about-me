---
title: "Claude Video Effects Setup Guide: 51 Effects You Type Into Claude Code"
date: "2026-12-08"
excerpt: "A free Claude Code skill that adds 51 effects to a talking head video. You drop the clip in, type /effects and a name, and the effect goes behind your head."
thumbnail: "assets/images/blog-thumbnails/claude-video-effects-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Video Editing
  - Video Effects
  - Free Tools
guide: true
---

This page is the setup guide for Claude Video Effects, the skill from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/Vibha-Ramprakash/claude-video-effects](https://github.com/Vibha-Ramprakash/claude-video-effects)
- All 51 effects: [the list in the README](https://github.com/Vibha-Ramprakash/claude-video-effects#the-51-effects)

## What it is

Claude Video Effects is a Claude Code skill by Vibha Ramprakash. It finds your face in a talking head clip and cuts you out, so an effect can go behind your head. It runs on your computer and keeps your audio. The repo had 1,410 stars on GitHub on December 8, 2026.

## Setup guide

You need Claude Code. The skill also needs ffmpeg and Python, and Claude installs them on the first run if they are missing.

1. Install the skill. Run this command in your terminal:

```bash
git clone https://github.com/Vibha-Ramprakash/claude-video-effects ~/.claude/skills/effects
```

On Windows (PowerShell), use `$HOME\.claude\skills\effects` as the folder.

2. Restart Claude Code, so the skill loads.

3. Drag your video into the chat. A vertical phone video works best.

4. Type `/effects` and the name of the effect. You can add the time or the word:

```text
/effects glitter-spotlight from 1 to 4 seconds, with the word FREE
```

The first run sets up the skill (about 2 minutes). Then Claude checks some frames and renders `yourvideo_effects.mp4` next to your original.

## The 6 commands from the video

- `/effects glitter-spotlight`: the lights go off and a gold word shines behind you.
- `/effects noise`: your own videos pile up behind you. Give it a folder of covers or screenshots.
- `/effects huge-strike`: one big word, then a red line crosses it out.
- `/effects fan-build`: your covers deal into a fan behind your head.
- `/effects backdrop-word`: a giant word drops in behind you.
- `/effects led-sign`: the room dims and a glowing sign types itself.

## My results

I tested 16 of the 51 effects on my own clips. 13 looked good. Each effect took 11 to 51 seconds to render on a 10 second clip.

## Watch out

- Your head needs room. On a tight shot, the cards had no space. Leave room above your head and at the sides.
- Use vertical clips. A wide 16:9 close-up looked bad in my test.
- The skill adds no sound and no captions.
- The licence is PolyForm Shield. You can use the effects in your videos, also paid ones. You cannot resell the effects.
- These are the starter versions of the author's paid studio. The repo itself has 51 effects.

The effects and the skill are by Vibha Ramprakash. The picture on this page is from my own test clips.
