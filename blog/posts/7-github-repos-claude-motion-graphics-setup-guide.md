---
title: "7 GitHub Repos for Claude Motion Graphics: Links and Setup Guide"
date: "2027-01-01"
excerpt: "Every link and install step from my video on 7 free GitHub repos that help Claude make motion graphics and animations, with a first prompt for each one."
thumbnail: "assets/images/blog-thumbnails/7-github-repos-claude-motion-graphics-setup-guide.jpg"
tags:
  - Claude Code
  - Motion Graphics
  - Animation
  - Blender
  - Open Source
  - Prompts
guide: true
---

This page has every link, install step and first prompt from my video about 7 free GitHub repos for motion graphics and animations with Claude.

Get the AI pipeline that edits my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![Four results: a HyperFrames cartoon about sunlight, a PixelFX sword move, the React Bits Card Swap, and a LittleJS castle hit by a cannonball](/assets/images/blog/7-repos-four-results.jpg)

## Links

1. Claude Animation Skills (15 video styles): [github.com/artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills)
2. HyperFrames (explainers and product videos): [github.com/heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
3. PixelFX (2D pixel art animation): [github.com/patch-gg/pixelfx](https://github.com/patch-gg/pixelfx)
4. Librosa (cut to the beat): [github.com/librosa/librosa](https://github.com/librosa/librosa)
5. React Bits (motion graphics you can copy by name): [github.com/DavidHDev/react-bits](https://github.com/DavidHDev/react-bits)
6. Blender MCP (3D animation): [github.com/ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender)
7. LittleJS (physics and collisions): [github.com/KilledByAPixel/LittleJS](https://github.com/KilledByAPixel/LittleJS)

## Which one to use

- **Claude Animation Skills:** a short video in a known style (PS2, Sims, Minecraft)
- **HyperFrames:** an explainer or a product video with text and charts
- **PixelFX:** 2D fights, fire, magic and game effects
- **Librosa:** an edit where every cut lands on the beat
- **React Bits:** one clean motion graphic for a video
- **Blender MCP:** 3D models and 3D animation
- **LittleJS:** things that fall, crash and bounce

## What you need first

- [Claude Code](https://claude.com/claude-code), in the terminal or the desktop app: for all 7
- [Node.js](https://nodejs.org/) 22.20 or newer: for repos 1, 2, 3 and 5
- [FFmpeg](https://ffmpeg.org/): for repos 1, 2 and 4
- [Python](https://www.python.org/downloads/) 3.10 or newer: for repos 1, 4 and 6
- [Blender](https://www.blender.org/download/) 3.0 or newer: for repo 6

On a Mac with [Homebrew](https://brew.sh/), this installs Node.js, FFmpeg and Python:

```bash
brew install node ffmpeg python
```

### The easy way: let Claude Code do it

You can install any of these repos with one message. Put the link of the repo in it:

<pre style="white-space:pre-wrap"><code>Install this repo for me: [link]
Read its README first. Show me the commands, and wait for my OK before you run them. Then tell me how to test it.</code></pre>

## 1. Claude Animation Skills

Type the name of a style and your idea, and Claude builds the scene and renders the video.

![Five of the styles: a PS2 car chase, a Sims kitchen on fire, a Minecraft house, a low poly dog and stick figure pirates](/assets/images/blog/7-repos-animation-styles.jpg)

```bash
git clone https://github.com/artemnovitckii/claude-animation-skills.git ~/claude-animation-skills
cd ~/claude-animation-skills && ./install.sh
```

Then open Claude Code in any folder and try the one from the video:

```text
/ps2 grandma outruns the cops
```

The other styles: `/sims`, `/roblox`, `/anthropic`, `/vox`, `/low-poly`, `/minecraft`, `/zach-3d-films`, `/kurzgesagt`, `/dan-koe`, `/stick-figure`, `/map-route`, `/breakdown`, `/graph` and `/minimalistic-graphics`.

Good to know:

- It is tested on macOS and Linux. On Windows, only some of the styles are tested.
- Most styles give you a vertical MP4 with no sound.
- `/stick-figure` and `/zach-3d-films` also make a voiceover. Run `./install.sh --voice` once before you use them (about 1 GB).

## 2. HyperFrames

HyperFrames is from HeyGen. Claude writes the video as a web page, and HyperFrames turns it into an MP4. It has about 450 ready made captions, charts and transitions.

```bash
npx skills add heygen-com/hyperframes
```

In the list, pick "Core Skills". Then open Claude Code and try the example from the README:

<pre style="white-space:pre-wrap"><code>Using /hyperframes, create a 10-second product intro with a fade-in title, a background video, and subtle background music.</code></pre>

Full guide: [HyperFrames setup guide](/blog/hyperframes-html-video-renderer-setup-guide.html)

## 3. PixelFX

A library with 244 pixel art effects and complete fighting moves. The skill teaches Claude to find, use and make effects. Type these two lines in Claude Code:

```text
/plugin marketplace add patch-gg/pixelfx
/plugin install pixelfx@pixelfx
```

Then start with the simple prompt from the video:

<pre style="white-space:pre-wrap"><code>Can you use the PixelFX GitHub repo to make a really nice sword combo? Make it really good.</code></pre>

See every effect in the [official gallery](https://patch-gg.github.io/pixelfx/).

Full guide: [PixelFX setup guide](/blog/pixelfx-claude-code-pixel-vfx-setup-guide.html)

## 4. Librosa

Librosa is a Python library that finds the tempo and the beats in a song. Claude uses it to know the exact second of each cut.

```bash
python3 -m venv ~/beats
source ~/beats/bin/activate
pip install librosa
```

Put your song and your clips in one folder, open Claude Code there, and send this:

<pre style="white-space:pre-wrap"><code>Use librosa to find the beats in song.mp3. It is installed in ~/beats.
Then cut the clips in this folder with FFmpeg, so that every cut lands on a beat.
Show me the list of cut times before you render.</code></pre>

To test librosa without Claude, save this as `beats.py` next to your song, and run `python beats.py`:

```python
import librosa

y, sr = librosa.load("song.mp3")
tempo, beats = librosa.beat.beat_track(y=y, sr=sr, units="time")
print("Tempo:", tempo)
print("Cut at:", beats.round(2))
```

The newest version needs Python 3.13. If your Python is older, pip installs an older version, and this test works with it too.

## 5. React Bits

A large gallery of animated components. You do not have to install it. You only need the name of the one you like.

1. Open [reactbits.dev](https://reactbits.dev/) and find a motion graphic.
2. Copy its name, for example Card Swap, Hyperspeed, Lanyard or Prompt Bar.
3. Give the name to Claude Code:

<pre style="white-space:pre-wrap"><code>Make a Card Swap motion graphic. Use the Card Swap component from https://github.com/DavidHDev/react-bits as inspiration.
Make it 8 seconds long, 1920x1080, and render it as an MP4.</code></pre>

Then ask for changes: longer, slower, or in your colors.

If you have a React project, you can also add the real component:

```bash
npx shadcn@latest add @react-bits/CardSwap-JS-CSS
```

## 6. Blender MCP

This connects Claude to Blender, so Claude can build, light and animate 3D scenes. The repo was called blender-mcp before. Install Blender first.

On a Mac or on Linux, one command sets up your AI apps and the Blender add on:

```bash
curl -LsSf https://www.mcp-for-blender.com/install.sh | sh
```

On Windows, in PowerShell:

```powershell
irm https://www.mcp-for-blender.com/install.ps1 | iex
```

If you have [uv](https://docs.astral.sh/uv/) already, you can use these two commands for Claude Code instead:

```bash
claude mcp add blender uvx mcp-for-blender
uvx mcp-for-blender install-addon
```

Close Claude fully and open it again. Then open Blender, and try something small first:

<pre style="white-space:pre-wrap"><code>Use Blender to make a small toy robot on a wooden table with soft light from a window.
Show me one picture first. Animate it only after I say yes.</code></pre>

Good to know:

- Blender must be open while Claude works. To check the connection, press N in the 3D view and open the "MCP for Blender" tab.
- Claude can run any Python code in Blender. Save your work first, and use a test file.
- To block risky code, set `BLENDER_MCP_SAFE_MODE=1`. The README shows how.

More for Blender: [94 free Blender skills for Claude Code](/blog/94-free-blender-skills-for-claude-code.html)

## 7. LittleJS

A tiny game engine with real physics and collisions. The same developer also made a plugin for Claude Code, and the engine is inside it. Type these two lines in Claude Code:

```text
/plugin marketplace add KilledByAPixel/LittleJS-AI
/plugin install littlejs@littlejs-ai
```

Then open an empty folder and try the idea from the video:

<pre style="white-space:pre-wrap"><code>Use LittleJS to make an animation of a cannonball that smashes into a pixel castle. Every block must fall with real physics.</code></pre>

The result opens in your browser. If you need a video file, ask Claude to record the page as an MP4.

You can also change the official examples in the [LittleJS example browser](https://killedbyapixel.github.io/LittleJS/examples). There is nothing to install.

## Watch out

- The 7 repos are free, but Claude Code needs a paid Claude plan.
- The first result is not always good. Say what looks wrong, one thing at a time, and ask Claude to fix it.
- React Bits is free for your own videos and products, also paid ones. You cannot sell the components themselves. Its license is MIT with the Commons Clause.
- Install commands change. If one does not work, look at the README of that repo.

Sources: the README of each repo above, and the [LittleJS AI README](https://github.com/KilledByAPixel/LittleJS-AI) (all checked January 1, 2027).
