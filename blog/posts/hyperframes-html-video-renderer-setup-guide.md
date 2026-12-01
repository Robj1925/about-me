---
title: "HyperFrames Setup Guide: HeyGen's Free Video Renderer for Coding Agents"
date: "2026-11-29"
excerpt: "HyperFrames is HeyGen's free, open source renderer that turns an HTML page into an MP4. Two commands add it to Claude Code. Here is the setup, the links and the limits."
thumbnail: "assets/images/blog-thumbnails/hyperframes-html-video-renderer-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - Video Editing
  - HeyGen
  - Open Source
guide: true
---

This page is the setup guide for HyperFrames, the free video renderer from HeyGen in my video.

Get the Claude Code skills and workflows I use to edit my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- Quickstart: [hyperframes.heygen.com/quickstart](https://hyperframes.heygen.com/quickstart)
- Docs: [hyperframes.heygen.com/introduction](https://hyperframes.heygen.com/introduction)
- Block catalog: [hyperframes.heygen.com/catalog](https://hyperframes.heygen.com/catalog/blocks/data-chart)

## What it is

HyperFrames is a free, open source framework from HeyGen. It turns HTML, CSS, JavaScript, media and seekable animations into MP4 videos. You do not drag clips on a timeline. Your coding agent writes the whole video as an HTML page.

The renderer opens that page in headless Chrome, seeks each frame, and encodes the frames with FFmpeg. The same input gives the same video every time.

It ships 9 skills that teach your agent the full loop: plan the video, write valid HTML, wire the animations, add media, lint, preview and render. The registry skill gives it about 450 ready made blocks, such as transitions, captions, charts and maps.

The repo had 94,039 stars on GitHub on December 1, 2026. It is not new: the repo was created in March 2026.

If you want a desktop editor with a timeline instead of the terminal, read my post on [HyperFrames Studio](hyperframes-studio-video-editor-for-ai-agents.html). This page is about the renderer and the repo.

## Setup guide

You need Node.js 22.19 or newer and FFmpeg. To use the skills, you need Claude Code or another coding agent that supports skills (Codex, Cursor, Gemini CLI and others).

1. Install the Claude Code plugin. In your terminal:

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

Or install the skills for any agent:

```bash
npx skills add heygen-com/hyperframes
```

In the picker, select "Core Skills".

2. Open Claude Code and ask for a video. This is the example prompt from the README:

```text
Using /hyperframes, create a 10-second product intro with a fade-in title, a background video, and subtle background music.
```

3. To work by hand with the CLI instead:

```bash
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

`preview` opens a live preview in your browser. `render` writes the MP4.

4. To get plugin updates in Claude Code, run `/plugin`, then select **Marketplaces**, **hyperframes**, **Enable auto-update**.

## Price

- The framework is Apache 2.0, with no per render fees and no commercial use limits.
- The HyperFrames Studio app has a free plan. Pro costs $25 a month and adds HeyGen's top video, image, voice and music models and 25,000 credits a month.
- The skills use your own coding agent, so they count against your Claude (or other agent) plan.

## Watch out

- Node 22.19 is the minimum. Older Node versions are not supported.
- The `/reverse-any-video` and `/style-sampling` skills need HyperFrames Pro.
- The community skills in a separate repo are maintained by the community. The README says to review them before use.
- The star count changes every day.

Sources: the [HyperFrames README and repo data](https://github.com/heygen-com/hyperframes), read on December 1, 2026.
