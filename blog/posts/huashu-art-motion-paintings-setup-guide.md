---
title: "Huashu Art Motion Setup Guide: Claude Makes Paintings That Move"
date: "2026-12-07"
excerpt: "A free skill with 36 art styles, from cave paintings to 8 bit. Claude designs one frame, then draws every layer in code and makes it move, with no video model."
thumbnail: "assets/images/blog-thumbnails/huashu-art-motion-paintings-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Animation
  - Motion Graphics
  - Free Tools
guide: true
---

This page is the setup guide for Huashu Art Motion, the free skill from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/alchaincyf/huashu-art-motion](https://github.com/alchaincyf/huashu-art-motion)
- English README: [README.en.md](https://github.com/alchaincyf/huashu-art-motion/blob/main/README.en.md)
- Official guide: [huasheng.ai/en/skills/huashu-art-motion](https://www.huasheng.ai/en/skills/huashu-art-motion/)
- Full demo films: [release v1.0.0](https://github.com/alchaincyf/huashu-art-motion/releases/tag/v1.0.0)

## What it is

Huashu Art Motion is a skill that teaches a coding agent to make art animations in code. You name a painter or a style. Claude designs one frame first, then draws every layer in code and makes it move. It uses no video model.

The skill includes:

- 36 art style recipes, from cave paintings to Van Gogh, Monet, Bauhaus and 8 bit, each with its own motion and transitions.
- 9 explainer animation styles, such as whiteboard, kinetic type and finance charts.
- A long scroll format, where a character walks from one painting into the next.
- Music made in code, timed to the action.

Basic animation needs no API key and no image or voice account. The repo is MIT licensed and had 8,420 stars on GitHub on December 7, 2026.

## Setup guide

You need Claude Code, Node.js with npm, [uv](https://docs.astral.sh/uv/) and ffmpeg.

1. Install the skill. In your terminal, run this command and pick Claude Code when it asks:

```bash
npx skills add alchaincyf/huashu-art-motion
```

2. Install the browser it draws in. You do this one time, before the first render:

```bash
uv run --with playwright playwright install chromium
```

3. Open Claude Code and ask for an animation in a style. For example:

```text
Make a 10 second animation in the style of Van Gogh: a night sky that turns over a small village.
```

Monet and Bauhaus work the same way:

```text
Make a 10 second animation in the style of Monet: a pond with a bridge, and the water ripples.
```

4. Claude shows you one designed frame first. Ask for changes to that frame until it is right. Then it animates the scene and renders the video.

## Other things to ask for

These requests are from the repo's own list:

```text
Recreate this animation. [give it a clip]
```

```text
Make an art animation from my narration.
```

```text
Make a film of someone walking through famous paintings.
```

```text
Make an animated segment for an explainer video.
```

```text
Add music and time it to the action.
```

## Watch out

- The skill files and most of its reference documents are written in Chinese. Claude reads them without a problem, but you will see Chinese file names.
- A person or a character in the scene needs an image model that you bring. Code draws the scenes, not the people.
- The clips in my video are the author's demos. I did not make them.
- The author's test run passed in Codex. The live test in Claude Code was not finished when I read the repo, so you can hit a rough edge.
- The code is MIT. The author's cartoon character and the Clawd fan film are not part of the MIT licence, so do not reuse those characters.
- The skill is free. Claude Code needs a paid Claude plan.

The clips in my video and the picture on this page are from Huashu Art Motion by Huashu (alchaincyf). Clawd is the Claude Code mascot of Anthropic, and the Clawd film is an unofficial fan demo by the author.

Sources: the [Huashu Art Motion English README](https://github.com/alchaincyf/huashu-art-motion/blob/main/README.en.md), read on December 7, 2026.
