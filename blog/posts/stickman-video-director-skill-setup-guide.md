---
title: "Stickman Video Director Setup Guide: Claude Code Makes Stickman Videos"
date: "2026-12-07"
excerpt: "A free skill that turns a topic or a script into a finished stickman video with voiceover, captions and sound effects. 18 styles, and it works in Claude Code."
thumbnail: "assets/images/blog-thumbnails/stickman-video-director-skill-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Animation
  - Faceless YouTube
  - Free Tools
guide: true
---

This page is the setup guide for Stickman Video Director, the free skill from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/kaomei/stickman-video-director](https://github.com/kaomei/stickman-video-director)
- All 18 styles with sample videos: [the repo README](https://github.com/kaomei/stickman-video-director#readme)
- Manual install and troubleshooting: [installation-troubleshooting.md](https://github.com/kaomei/stickman-video-director/blob/main/skills/directing-stickman-videos/references/installation-troubleshooting.md)

## What it is

Stickman Video Director is a skill for coding agents such as Claude Code and Codex. You send a topic, an article, a link or a full script. You approve the script and a preview. Then the agent makes the finished stickman video, with voiceover, captions and sound effects.

It has 18 styles in two groups:

- **A, Model Engine (9 styles).** The agent writes a storyboard and prompts, and a video model that you bring (for example Google Flow) makes the clips. This uses video credits.
- **B, Code Engine (9 styles).** The agent makes the art in layers, writes the animation code and renders the video on your computer. This uses no video model credits. It is the mode from my video.

The Code Engine styles are Minimal Line Art, Colorful Hand-Drawn, Retro TV, Survival Thriller, Avatar Explainer, Meme Story Animation, Pixel Theater, Greek Mythology and Whiteboard Animation.

The repo is MIT licensed and had 10,442 stars on GitHub on December 7, 2026.

## Setup guide

You need Claude Code, Node.js with npm, and Git. On first use the agent checks the other tools (such as FFmpeg) and helps you install what is missing.

1. Open Claude Code and send this message:

```text
Help me install this skill:
https://github.com/kaomei/stickman-video-director
After installation, read SKILL.md and tell me you're ready.
```

If you prefer the terminal, or the install times out, run this command and pick Claude Code when it asks:

```bash
npx skills add kaomei/stickman-video-director --skill directing-stickman-videos
```

2. Pick a style in the [README](https://github.com/kaomei/stickman-video-director#readme). Each style shows sample videos. Write down its code, for example B1.

3. Send your topic, the length and the style. This is the Code Engine prompt from the repo:

```text
Use Code Engine (B) to turn the following topic or article into an engaging stickman video:
[Paste an article, a news story, or a link, or describe your topic]
Requirements: 16:9 landscape, 8 minutes, style B1 "Minimal Line Art," with voiceover, captions, and sound effects.
First, check that the local tools for image generation and rendering are set up. Then provide a complete script and a preview of the opening 20 seconds with audio.
After I approve both, automatically prepare all assets, write the code, and render the complete video locally.
```

Change `16:9 landscape` to `9:16 portrait` for Shorts, Reels and TikTok. Start with a short length, such as 30 to 60 seconds, for your first video.

4. Read the script and watch the 20 second preview. Ask for changes until both are right, then approve them. The agent prepares the art, the animation, the captions and the audio, and renders the full video on your computer.

5. To change one part later, name that part. The agent changes that section and keeps the parts you approved.

## Thumbnail and title

When the video is done, send this:

```text
Create a thumbnail, video title, description, and pinned comment for the video we just made, using the approved visual style.
```

## Watch out

- The skill is free. Claude Code needs a paid Claude plan, and a long video uses a fair amount of your usage.
- The Code Engine needs an image tool for the art and a text to speech tool for the voice. The sample videos in the repo were made with Codex, which has an image tool built in. In Claude Code you connect your own image tool and voice tool, and those can have their own costs.
- The Model Engine (A styles) needs a video model with credits. A long video costs much more there.
- The sample clips in my video are from the repo. Your results can vary with the model and the tools you connect.
- The author recommends agents with strong coding ability. Weaker models may not match the samples.

The sample clips in my video and the picture on this page are from the Stickman Video Director repo by kaomei (MIT).

Sources: the [Stickman Video Director README](https://github.com/kaomei/stickman-video-director) and its installation guide, read on December 7, 2026.
