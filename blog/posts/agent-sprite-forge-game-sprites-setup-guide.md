---
title: "Agent Sprite Forge Setup Guide: Animated Game Characters From One Picture"
date: "2026-12-08"
excerpt: "A free Claude Code plugin that turns one approved picture into a full set of game animations: idle, walk, run, attack, jump and hurt, packaged for Godot or a web game."
thumbnail: "assets/images/blog-thumbnails/agent-sprite-forge-game-sprites-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - Game Development
  - AI Animation
  - Free Tools
guide: true
---

This page is the setup guide for Agent Sprite Forge, the free plugin from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/0x0funky/agent-sprite-forge](https://github.com/0x0funky/agent-sprite-forge)
- Quickstart: [the repo README](https://github.com/0x0funky/agent-sprite-forge#quickstart)
- Image and video routes: [Routes and providers](https://github.com/0x0funky/agent-sprite-forge#routes-and-providers)
- Known limits: [known-limitations.md](https://github.com/0x0funky/agent-sprite-forge/blob/main/docs/known-limitations.md)

## What it is

Agent Sprite Forge is a set of agent skills for Claude Code (as a plugin), Codex and Grok. You describe a character and approve one picture, the master still. The agent then makes one short image to video clip for each move. Python tools cut out the background, find the loop, set the timing and package each move for Godot, Aseprite or a web game.

The repo is MIT licensed and had 6,640 stars on GitHub on December 8, 2026.

## Setup guide

You need Claude Code, Python 3.10 or later, and ffmpeg 5.1 or later on your `PATH`. You also need one image and video route (see step 2).

1. Install the plugin. Run these three commands in your terminal:

```bash
claude plugin marketplace add 0x0funky/agent-sprite-forge --sparse .claude-plugin skills
claude plugin install agent-sprite-forge@agent-sprite-forge
python -m pip install "numpy>=1.26" "Pillow>=10.1" "scipy>=1.11"
```

`--sparse` downloads only the plugin and the skills, not the showcase media. Start a new Claude Code session after the install, so the skills load.

2. Connect an image and video route. The plugin does not include an image model. Use one of these:

- A signed in CLI on your computer. Codex CLI or Antigravity CLI make the pictures. Grok CLI makes pictures and the image to video clips. This uses your subscription quota, with no API key.
- An API key for OpenAI, Google Gemini, xAI, BytePlus or fal.ai. Put the key in an environment variable or in `~/.config/agent-sprite-forge/config.json`. The [README](https://github.com/0x0funky/agent-sprite-forge#setting-api-keys) lists the variable names.

The animation step needs video. Without a video API key, that means the Grok CLI.

3. Make the master still. Send this prompt and change the character to yours:

```text
Use $generate2dsprite to make a master still of Aria, a young swordswoman hero: short dark hair, a teal hooded cloak, a long red scarf and one steel sword. Side view, facing right, HD.
```

The agent makes three takes and shows them to you. Ask for a fix if one is near, then approve one.

4. Make the sprite set. Send this prompt:

```text
Use $video2dsprite to animate the approved Aria master: idle, walk, run, attack, jump and hurt. Package them for Godot and the web.
```

The agent makes one clip for each move, cuts out the background, loops the idle, walk and run, and sets the attack, jump and hurt to game speed. It shows you a review sheet for each move before it accepts it.

5. Use the files. Each move ends as a package with transparent PNG frames. The export step adds the Godot and Aseprite files.

## Watch out

- The plugin is free. Claude Code needs a paid Claude plan, and the image and video model you connect has its own cost or quota.
- Image to video models drift on fast arms and legs. Expect retakes on run and jump.
- The author says the engine and editor imports of the exporters are not verified yet. Test the files in your engine.
- The MIT license covers the code. Your generated pictures and clips follow the terms of the model provider. Use original characters, or characters you own, for commercial work.
- I did not install or run the plugin for my video. Your results can vary with the model you connect.

The sample clips in my video and the picture on this page are from the Agent Sprite Forge repo by 0x0funky (MIT).
