---
title: "Claude Animated Shorts Setup Guide: Story Shorts Made With Only Code"
date: "2026-12-13"
excerpt: "A free Claude Code skill that makes 55 to 70 second animated story Shorts: 2D characters in a painted 3D world, with music and sound effects, rendered on your own computer with no AI video generator."
thumbnail: "assets/images/blog-thumbnails/claude-animated-story-shorts-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Animation
  - Remotion
  - Free Tools
guide: true
youtubeId: "BWDA_NrozFw"
---

This page is the setup guide for Claude Animated Shorts, the free skill from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/mromidev/claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts)
- Install steps: [the repo README](https://github.com/mromidev/claude-animated-shorts#install)
- The author's full workflow video: [How to Make Viral Animated Shorts Using Claude](https://www.youtube.com/watch?v=OtbLL6OBNE4)
- Remotion: [remotion.dev](https://www.remotion.dev/)

## What it is

Claude Animated Shorts is a skill for Claude Code. You give Claude a topic, and it makes a vertical animated story Short of 55 to 70 seconds: 2D characters in a colourful 3D world, with ink outlines, a painted town, lens blur, moving cameras, music and sound effects.

Everything is code. The picture is rendered with three.js inside Remotion on your own computer, and the music and sound effects are synthesized by scripts. No AI video generator is used.

The repo includes the full source of the author's demo, "The Bridge That Fell for a Song", a 67 second Short about the 1831 Broughton bridge. It is MIT licensed and had 6,944 stars on GitHub on December 13, 2026.

## Setup guide

You need Claude Code, Node, Python 3 and ffmpeg.

1. Get the skill. Clone the repo into your Claude skills folder:

```bash
git clone https://github.com/mromidev/claude-animated-shorts ~/.claude/skills/cartoon-3d-short
```

You can also download the ZIP from GitHub and copy the folder to `~/.claude/skills/cartoon-3d-short/`. Start a new Claude Code session after this, so the skill loads.

2. Install Remotion. Remotion is the tool that turns code into video. The skill needs a Remotion project with the `@remotion/three` package. Follow the install steps on [remotion.dev](https://www.remotion.dev/), or ask Claude Code to set up the project for you.

3. Ask Claude Code. Open Claude Code and send this prompt, with your own topic:

```text
Use the cartoon short skill and make a short about the 1831 Broughton bridge collapse
```

Claude then follows the skill in this order: topic and facts, script, voice, shot plan, stills, renders. You add the voice. At the end you get the final 2K render and the sound mix.

## Watch out

- The skill is free. Claude Code needs a paid Claude plan.
- Remotion is free for individuals and for companies with up to 3 employees. Larger companies need a Remotion license.
- Set `REMOTION_TMP` to a folder on a large drive. The README says each Remotion bundle copies about 1.3 GB into the temp folder.
- Render time depends on your computer.
- The story, the characters and the voice must be your own. The reference frames in the repo are from other channels and are for style study only, so do not publish them.
- The MIT license covers the code and the docs.
- Your results can vary with your topic and your computer.

The demo clips in my video and the picture on this page are from the skill author's demo (mromidev).
