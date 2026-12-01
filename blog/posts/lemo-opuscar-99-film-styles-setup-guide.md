---
title: "Lemo Opuscar Setup Guide: Claude Makes Animated Films in 99 Styles"
date: "2026-11-30"
excerpt: "A free Claude Code plugin with 99 film styles. Name a style and your story in one sentence, and Claude makes the film in code, with no video model."
thumbnail: "assets/images/blog-thumbnails/lemo-opuscar-99-film-styles-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Animation
  - Open Source
  - Free Tools
guide: true
---

This page is the setup guide for Lemo Opuscar, the free Claude Code plugin from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)
- Gallery (all 99 styles, each with its demo film): [lemomo-ai.github.io/lemo-opuscar](https://lemomo-ai.github.io/lemo-opuscar/)
- Style index: [styles/README.md](https://github.com/lemomo-ai/lemo-opuscar/blob/main/styles/README.md)

## What it is

Lemo Opuscar is a library of 99 film styles for Claude Code, in 15 categories: painting, print, cartoons, games, 3D, data and more. Each style is a style prompt plus a demo film made in code.

You name a style and give your story. Claude then works like a small studio. It writes the story, renders every frame from canvas and WebGL pages, makes the narration with text to speech, writes an original score from free sample libraries, and mixes the film. It uses no video generation and no stock footage.

The repo had 23,262 stars on GitHub on November 30, 2026.

## Setup guide

You need Claude Code, Node 20 or newer, ffmpeg 7 or newer, and Python 3.11 or newer (or uv). The agent installs the rest.

1. Install the plugin. In your terminal:

```bash
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab
```

2. Open Claude Code in any folder and set the effort to high:

```text
/effort high
```

3. Pick a style in the [gallery](https://lemomo-ai.github.io/lemo-opuscar/) and watch its demo film.

4. Ask for your film in one sentence. This is the prompt from my video:

```text
Make a film in the Neon Tubes style about the coffee farm my family runs.
```

You can add a length, a narrator, your own photos or your own music:

```text
Make a 45-second film in the watercolor style about the coffee farm my family runs. Warm female narrator.
```

5. Answer its questions. It asks once, at the start: anything it cannot decide about your topic, whether you have your own voice, music or other material, and whether you want to see a storyboard first.

On first use the plugin downloads its guides, tools and style prompts to `~/lemo-opuscar`. Each film's project, from source to finished video, goes in the folder you started from.

If you do not know what to ask, type `/lemo-opuscar:lemo-opuscar` and nothing else. It shows the options.

## Make a style your own

You can change a library style into your own version, with your brand colours, logo, fonts and characters, or start from a blank page:

```text
I want to change the Ukiyo-e style into my own version.
```

Your own styles are saved in `~/lemo-my-styles/` and stay through updates.

## Update

```bash
claude plugin marketplace update lemolab && claude plugin update lemo-opuscar@lemolab
```

Then restart Claude Code.

## Watch out

- One film takes the agent about 30 to 60 minutes and a fair amount of tokens.
- It is built for Claude. The author says other models may not reproduce the styles well.
- Ubuntu 24.04 ships ffmpeg 6.1, which is too old. Use a static build of ffmpeg 7.
- Three styles (Manga Panels, Text Flash Cuts, Comic History Cartoon) need an image generator that you bring. All other styles work without one.
- The default output is 1920x1080 at 24 fps. Ask for vertical if you want Shorts or Reels.
- Films you make with the library are yours, commercial films included. The code is MIT. The style prompts and guides are CC BY-NC 4.0, so do not resell the library itself.
- The plugin is free. Claude Code needs a paid Claude plan.

The demo films in my video and the picture on this page are from Lemo-Opuscar by Lemomo (LemoLab), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), cropped.

Sources: the [Lemo Opuscar README and LICENSE](https://github.com/lemomo-ai/lemo-opuscar), read on November 30, 2026.
