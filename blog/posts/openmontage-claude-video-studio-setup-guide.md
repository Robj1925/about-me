---
title: "OpenMontage Setup Guide: Claude Code Makes Full Videos From One Sentence"
date: "2026-11-30"
excerpt: "A free, open source video production system for Claude Code. Ask for a video in one sentence, approve the plan and the cost, and the agent makes the finished video."
thumbnail: "assets/images/blog-thumbnails/openmontage-claude-video-studio-setup-guide.jpg"
tags:
  - Claude Code
  - AI Video
  - AI Animation
  - Open Source
  - Free Tools
guide: true
---

This page is the setup guide for OpenMontage, the open source video production system from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage)
- Prompt gallery (tested prompts with cost and time estimates): [PROMPT_GALLERY.md](https://github.com/OpenMontageInc/OpenMontage/blob/main/PROMPT_GALLERY.md)
- Provider guide (keys, pricing, free tiers): [docs/PROVIDERS.md](https://github.com/OpenMontageInc/OpenMontage/blob/main/docs/PROVIDERS.md)
- Site: [openmontage.video](https://www.openmontage.video/)

## What it is

OpenMontage turns an AI coding assistant into a video production crew. You say what you want in plain language. The agent does the research, the script, the assets, the edit and the final render, and it asks for your approval at each creative step.

It works with Claude Code, Cursor, Copilot, Windsurf and Codex. The README lists more than 100 production tools and pipelines for explainers, animation, cinematic trailers, documentary montages, talking head videos, screen demos, podcast clips and dubbing.

The repo had 84,624 stars on GitHub on November 30, 2026.

## Setup guide

You need Python 3.10 or newer, FFmpeg, Node.js (22.23.4 or newer on the 22 line) and an AI coding assistant such as Claude Code.

1. Install it. In your terminal:

```bash
git clone https://github.com/OpenMontageInc/OpenMontage.git
cd OpenMontage
make setup
```

2. Open the `OpenMontage` folder in Claude Code.

3. Ask for your video in one sentence. This is the prompt from my video, and it needs no API keys:

```text
Make a 60-second animated explainer about how neural networks learn
```

For a video made from real footage, with no paid video model:

```text
Make a 75-second documentary montage about city life in the rain. Use real footage only, no narration, elegiac tone, with music.
```

4. Approve each step. The agent pauses at the proposal, the script, the scene plan and the generated assets. It gives a cost estimate before it spends. A local board called Backlot opens by itself and shows the script, the storyboard and the spend. You can also open it by hand:

```bash
python -m backlot open
```

5. Optional: add API keys to the `.env` file for generated images, video clips, premium voices and music. Every key is optional. The README examples: `FAL_KEY` (FLUX images plus Veo and Kling video), `ELEVENLABS_API_KEY`, `OPENAI_API_KEY`, `GOOGLE_API_KEY`, and free developer keys for Pexels, Pixabay and Unsplash.

## What you get with zero API keys

- Narration with Piper, a free offline text to speech tool.
- Free and open footage from Archive.org, NASA and Wikimedia Commons.
- Animated scenes, charts, text cards and word level captions with Remotion and HyperFrames.
- Editing, audio mix and subtitles with FFmpeg.

## Watch out

- The banana short in my video ("The Last Banana") used six Kling clips through fal.ai, which is a paid service. Its total cost was $1.33. Generated video clips always need a paid key or a local GPU.
- With no paid keys, the agent uses stock footage and still images that it animates. That is a different look from the banana short.
- The README gives these cost ranges: about $0.15 to $1.50 with one image or video provider, about $1 to $3 with a full setup. Two of its showcase films cost about $4 and about $5.
- The default budget cap is $10, and the agent asks before any single action above $0.50. You can change both.
- Free local video generation needs a GPU (`make install-gpu`).
- A video takes time. The prompt gallery in the repo estimates 5 to 40 minutes per video, by prompt.
- OpenMontage itself is free. Claude Code needs a paid Claude plan.
- The licence is AGPL 3.0. Read it before you build a product on the code.
- The site, openmontage.video, is about OpenMontage Studio, a desktop app in private alpha with a waitlist. The repo in this guide needs no waitlist.

The demo videos in my video and the picture on this page are from the [OpenMontage README](https://github.com/OpenMontageInc/OpenMontage).

Sources: the [OpenMontage README, LICENSE and PROMPT_GALLERY.md](https://github.com/OpenMontageInc/OpenMontage), and openmontage.video, read on November 30, 2026.
