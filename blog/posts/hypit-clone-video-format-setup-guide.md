---
title: "Hypit Setup Guide: Remake Any Video Format With Claude Code"
date: "2026-11-30"
excerpt: "A free, open source skill for Claude Code and Codex. Give it a video with a format you like, and the agent rebuilds it with your own face, words and product."
thumbnail: "assets/images/blog-thumbnails/hypit-clone-video-format-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Video
  - Open Source
  - Free Tools
guide: true
---

This page is the setup guide for Hypit, the free skill for Claude Code from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/hypit-ai/hypit](https://github.com/hypit-ai/hypit)
- Site: [hypit.ai](https://hypit.ai)
- Quickstart: [hypit.ai/quickstart](https://hypit.ai/quickstart/)
- Examples (podcast, street interview, ranking): [examples folder](https://github.com/hypit-ai/hypit/tree/main/examples)

## What it is

Hypit gives a coding agent (Claude Code, Codex) a language and tools to make video. You give it a video, and the agent rebuilds it as a full workflow: footage, captions, B-roll and effects, all tied to the spoken words and not to seconds.

Then you change what you want: the host, the words, the product, the language or the aspect ratio. The structure stays. The result is a project that you can edit and run again, so one format can become many versions.

You do not need a reference video. You can also start from a template or describe the video you want.

The repo had 31,959 stars on GitHub on November 30, 2026.

## Setup guide

You need a coding agent that can use skills (Claude Code or Codex), Node 22.15 or newer, and a reference video or a description of the video you want.

1. Install the skill. In your terminal:

```bash
npx skills add hypit-ai/hypit -g
```

On first use, the agent looks for the Hypit program and helps you install it. You do not need to clone the repo.

2. Open your video project folder in the agent and give it a reference, plus your own face, product or brand files. This is the prompt from my video:

```text
/hypit Use this video as a reference: /path/to/video.mp4. Replace the host with me and the product with mine, keeping the podcast format.
```

Or start without a reference video:

```text
/hypit Make a ranking video that puts Hypit in S tier.
```

3. Choose the model services. The agent checks which tools you have. For a spoken reference it uses WhisperX to get the words and their timing. You can use HypiHub (the hosted service from the Hypit team), your own API keys, or local models.

4. Read the cost and approve it. Before paid work, the agent tells you the account, the planned work and the estimated cost. Nothing paid runs before you agree.

5. Watch the result and ask for changes. The agent can open Studio, where you see the timeline and can edit the video. Ask for more versions in the same chat.

## Watch out

- The skill and the framework are free. The AI models that make images, video and voice are not. The three README demos cost $1.07, $1.09 and $1.15 each, by the README. Your coding agent has its own cost too.
- Videos made only from captions, motion graphics and code need no generation model, so they have no model fees.
- Use your own face, your own voice and footage that you have the right to use. Copy the format of a video, not the person in it, and do not post another creator's video again as yours.
- Some README demos show photos of real people (football players, tech founders). I did not use those. The hosts in the demos I showed are AI characters.
- The licence is Apache 2.0 with extra conditions. You can use it for your own work, commercial work included, and the videos you make are yours. You cannot resell Hypit or run it as a hosted service for other people without a commercial licence. You cannot remove the Hypit name and logo from its command line tool and run reports.
- Models and services from other companies have their own terms.

The demo clips in my video and the picture on this page are from the Hypit README and quickstart, cropped.

Sources: the [Hypit README, LICENSE and quickstart](https://github.com/hypit-ai/hypit), read on November 30, 2026.
