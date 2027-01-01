---
title: "Anime Ocean Scenes with Claude Code: Free Skill Setup Guide"
date: "2026-12-31"
excerpt: "Set up the free Claude Code skill from my video and make an animated anime ocean from one sentence. It has the download, the install steps, prompts to copy and fixes for common problems."
thumbnail: "assets/images/blog-thumbnails/anime-ocean-claude-code-skill-setup-guide.jpg"
tags:
  - Claude Code
  - Claude Skills
  - AI Animation
  - Creative Coding
  - Prompts
youtubeId: "U8bYfUV5EuU"
guide: true
---

This is the setup guide for the free skill from my video. You type one sentence, and Claude Code makes an animated ocean scene as a 1080p video. Every whale, fish, coral and sunbeam is drawn with code. There are no AI images and no stock footage.

**The skill on GitHub:** [github.com/Robj1925/claude-anime-ocean](https://github.com/Robj1925/claude-anime-ocean)

Make videos like this with AI in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![An old blue whale and her calf swim over a coral reef, drawn with code](/assets/images/blog/anime-ocean-whale-reef.jpg)

## What you need

| Tool | Why | How to get it |
|---|---|---|
| [Claude Code](https://claude.com/claude-code) | It reads your sentence and writes the scene | Claude website |
| Python 3 | It runs the renderer | [python.org](https://www.python.org/downloads/) |
| ffmpeg | It makes the video file | Mac: `brew install ffmpeg`. Others: [ffmpeg.org](https://ffmpeg.org/download.html) |
| Google Chrome | It draws the frames in the background | You probably have it. Chromium and Edge also work |

You do not need other packages or an API key. I made and tested the skill on a Mac.

## Step 1: install the skill

Pick one of these three ways.

### The easy way: let Claude Code do it

Open Claude Code and paste this:

<pre style="white-space:pre-wrap"><code>Clone https://github.com/Robj1925/claude-anime-ocean and copy its anime-ocean folder into ~/.claude/skills. Then check that Python 3, ffmpeg and Chrome are on this computer.</code></pre>

### The way from the video: the zip file

1. [Download anime-ocean.zip](https://github.com/Robj1925/claude-anime-ocean/releases/latest/download/anime-ocean.zip).
2. Unzip it.
3. Put the folder `anime-ocean` in `.claude/skills` in your project. If the folders `.claude` and `skills` are not there, make them.

On a Mac, a folder that starts with a dot is hidden. Press **Command + Shift + .** in Finder to see it.

### The terminal way

<pre style="white-space:pre-wrap"><code>git clone https://github.com/Robj1925/claude-anime-ocean.git
mkdir -p ~/.claude/skills
cp -R claude-anime-ocean/anime-ocean ~/.claude/skills/</code></pre>

With `~/.claude/skills`, the skill works in all your projects. With `.claude/skills` in one project, it works only there.

When you are done, start a new Claude Code session, so it finds the skill.

![The three steps from the video: unzip it, drop it into .claude/skills, type one sentence](/assets/images/blog/anime-ocean-three-steps.jpg)

## Step 2: type one sentence

This is the sentence from the video:

<pre style="white-space:pre-wrap"><code>one old whale and her calf over a reef</code></pre>

Claude writes a small scene file, draws three test pictures, corrects what looks wrong, and then renders the video.

**How long it takes:** one second of video takes about 8 to 15 seconds to render on a Mac with 8 cores. The normal length is 24 seconds, so start with a 5 second scene.

## More prompts to copy

![Four scenes from the skill: a sea turtle at sunset, a jellyfish at night, a shark in a storm, and a manta ray over pink and purple coral](/assets/images/blog/anime-ocean-four-scenes.jpg)

**Sea turtle at sunset**

<pre style="white-space:pre-wrap"><code>Make a 5 second anime ocean scene at sunset. One big sea turtle swims over the reef, with two clownfish near the sand.</code></pre>

**Jellyfish at night**

<pre style="white-space:pre-wrap"><code>Make a 5 second anime ocean scene at night. One giant jellyfish glows in the middle, with two small jellyfish far away.</code></pre>

**Shark in a storm**

<pre style="white-space:pre-wrap"><code>Make a 5 second anime ocean scene in a storm. A big shark swims past a school of small fish.</code></pre>

**Manta ray and pink coral**

<pre style="white-space:pre-wrap"><code>Make a 5 second anime ocean scene by day, with only pink and purple coral. A big manta ray glides over the reef, with one blue tang near the sand.</code></pre>

### What you can ask for

| Setting | Options |
|---|---|
| Time of day | day, sunset, night |
| Current | still, calm, strong, storm |
| Creatures | humpback, orca, dolphin, shark, swordfish, tuna, clownfish, blue tang, angelfish, butterflyfish, moray eel, sunfish, sea turtle, manta ray, jellyfish, and schools of small fish |
| Coral colors | pink, orange, purple, yellow, teal, red |
| Camera | how far it glides to the right, and how close it moves |
| Also | length in seconds, amount of seagrass, bubbles and dust |

## Step 3: change the skill itself

You can change the skill, and not only one scene. Then every scene after that gets the change. This is the prompt from the video:

<pre style="white-space:pre-wrap"><code>make the skill's default time of day night</code></pre>

![Claude changes one line in defaults.json from day to night, and the next scene is a night sea](/assets/images/blog/anime-ocean-change-default.jpg)

Claude changes one line in `defaults.json`. Two more ideas:

<pre style="white-space:pre-wrap"><code>Add a new creature to the anime-ocean skill: a small yellow pufferfish. Start from the line of the sunfish, then draw one still so I can see it.</code></pre>

<pre style="white-space:pre-wrap"><code>Add a new time of day to the anime-ocean skill: early morning, with pale pink light. Draw one still so I can see it.</code></pre>

## What is in the folder

| Folder | What it does |
|---|---|
| `anime-creatures` | 15 creatures from one engine. One line of numbers is one species |
| `anime-current` | One current that moves everything, from left to right |
| `anime-seagrass` | About 16,000 blades in the whale shot, drawn new in every frame |
| `anime-coral` | The corals and rocks |
| `anime-light` | The water, the sunbeams, the net of light on the sand and the time of day |

These are the numbers in a creature line that change the most:

- `L` is the length of the body.
- `w` is the speed of the tail.
- `amp` is how much the body bends.
- `taper` is how much the end of the body narrows into the tail. The whale uses 0.42.
- `cols` is the list of colors, from light to dark.

## If something goes wrong

- **Claude does not use the skill.** Start a new session. Then check that the file is at `.claude/skills/anime-ocean/SKILL.md`. Some unzip tools make a folder inside a folder.
- **"ffmpeg is not installed."** Install it, open a new terminal and try again.
- **"No Chrome, Chromium or Edge found."** Install Chrome. If it is in an unusual place, set `CHROME` to its path.
- **The computer gets slow.** Tell Claude: "render it with 2 workers".
- **A rock or a small fish covers the face of the star.** Tell Claude what you see and at which second. For example: "At 3 seconds, a fish is in front of the eye of the whale."
- **The video has no sound.** That is normal. The skill makes only the picture. Add music or ocean sound in your editor.

The skill has the MIT license, so you can use your scenes in your own videos.
