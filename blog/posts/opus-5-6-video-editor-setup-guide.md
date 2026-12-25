---
title: "Make Claude Opus 5.6 Your Video Editor: Full Setup and All 5 Prompts"
date: "2026-12-24"
excerpt: "The full setup from my video: the folder, the model settings, the tools, and the 5 prompts to copy so Claude Code can edit your videos."
thumbnail: "assets/images/blog-thumbnails/opus-5-6-video-editor-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Opus 5.6
  - AI Video Editing
  - Claude Skills
  - Free Tools
guide: true
---

This page has the setup steps and the 5 prompts from my video, ready to copy.

Get the Claude Code skills that edit my videos, with `/short-form-edit` from the video, in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Effects: [claude-video-effects](https://github.com/Vibha-Ramprakash/claude-video-effects)
- Captions: [claude-caption-styles](https://github.com/Vibha-Ramprakash/claude-caption-styles)
- Motion graphics: [hop-studio-motion](https://github.com/Vibha-Ramprakash/hop-studio-motion)
- Graphics from code: [HyperFrames](https://github.com/heygen-com/hyperframes)
- Captions on your computer: [Faster Whisper](https://github.com/SYSTRAN/faster-whisper)

## Setup guide

1. Open the Claude app and switch to **Code**.
2. Make a new folder with the name **Video Editor**.
3. Put your raw video in the folder and name it `raw.mp4`. The prompts use this name.
4. Start a new session in the folder.
5. Pick **Opus 5.6** and set the effort to **High**.
6. Paste the prompts below, one at a time. Wait for each one to finish.

Claude asks before it installs something. Read what it wants to run, then approve it.

## Prompt 1: set up my editor

This gets the three tools: FFmpeg for the cuts, HyperFrames for the graphics, and Faster Whisper for the captions.

> Check this folder for the tools below. Install only the ones that are missing. Use FFmpeg to cut and join clips. Add the HyperFrames skills for graphics. Use Faster Whisper to write captions on this computer, with a time for each word. Test all three on five seconds of raw.mp4 and show me the result. Do not change the original file.

HyperFrames needs Node.js 22.19 or newer. To add its skills yourself, run this command and pick "Core Skills":

```bash
npx skills add heygen-com/hyperframes
```

## Prompt 2: build my style kit

This adds the effects, the caption styles and the motion graphics.

> Get these repos from Vibha-Ramprakash on GitHub: claude-video-effects, claude-caption-styles and hop-studio-motion. Read the license of each one. Make one five second sample with each and let me pick what I like. Save my choices.

You can also install the two skills yourself. Run these commands, then restart Claude Code:

```bash
git clone https://github.com/Vibha-Ramprakash/claude-video-effects ~/.claude/skills/effects
git clone https://github.com/Vibha-Ramprakash/claude-caption-styles ~/.claude/skills/captions
```

Then you can type `/effects orbit` or `/captions pop-sticker`. The motion graphics pack also has a [free editor in the browser](https://vibha-ramprakash.github.io/hop-studio-motion/).

## Prompt 3: write my editing rules

Claude reads the `CLAUDE.md` file at the start of each session, so you give your rules only one time.

> Ask me one question at a time about my viewers, my brand colors, my fonts and the edits I never want. Give me three choices each time. Then save my answers in CLAUDE.md and follow them in each edit.

## Prompt 4: read the reference

Start a new session in the same folder. Drop in your raw footage, paste the link to a video you like, and say exactly what you like about it. If Claude cannot open the link, put the video file in the folder.

> Study the reference video next to raw.mp4. List each cut, text style, zoom and sound with its time. Tell me what makes the pace work. Show me the cut list before you edit.

## Prompt 5: make a storyboard

Fix the edit here, before you export.

> Build one HTML page with a card for each scene: picture, start and end time, and the words I say. Let me play it, move the text and change the order. Wait for my approval before you export.

## Good to know

- **Check the licenses.** The caption styles are for personal, non-commercial videos only. You can use the video effects in paid client and brand work, but you cannot resell them.
- **Price.** On the API, Opus 5.6 is $4 in and $20 out per million tokens. GPT-6.3 Astra is $8 in and $40 out.
- **Usage.** High effort uses more of your plan. Test on a short clip first.

The effects, caption styles and motion graphics pack are by Vibha Ramprakash.
