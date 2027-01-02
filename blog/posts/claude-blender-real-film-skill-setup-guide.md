---
title: "Realistic 3D Films with Claude and Blender: Free Skill and Prompts"
date: "2027-01-01"
excerpt: "The free Claude Code skill and both prompts from my Moon film video. Write one sentence, and Claude makes a realistic 3D picture or short film in Blender on your own computer."
thumbnail: "assets/images/blog-thumbnails/claude-blender-real-film-skill-setup-guide.jpg"
youtubeId: "XNdeftjQPgQ"
tags:
  - Claude Code
  - Claude Skills
  - Blender
  - AI Animation
  - Prompts
guide: true
---

This page has the free skill and both prompts from my video. Claude Opus 5.6 made a 40 second film about a rover alone on the Moon, with Blender and a Mac mini. Every step is now one skill, so you can start from one sentence.

**The skill on GitHub:** [github.com/Robj1925/claude-real-film](https://github.com/Robj1925/claude-real-film)

Make videos like this with AI in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![Four pictures from the film: the rover in a wide valley, its wheels with dust, its lights on the ground, and old footprints](/assets/images/blog/real-film-moon-film.jpg)

## The two prompts from the video

You can use these without the skill.

### 1. Check your computer first

Use this before you build anything. Put your idea in the brackets.

<pre style="white-space:pre-wrap"><code>I want to make a realistic 3D shot of [your idea].
First check my computer, and test it with something small.
Tell me honestly what it can finish in one night.
Then give me an easy, a medium and a hard version.
Do not build anything yet.</code></pre>

### 2. Find what looks fake

Use this after each picture. Then send it again, and again. Do not stop when it looks okay.

<pre style="white-space:pre-wrap"><code>Open the last picture at full size and really look at it.
Name the three things that look most fake. Worst one first.
Fix only the worst one.
Make the picture again, and put both next to each other.</code></pre>

![The wheels before and after: first a clean rover with dust like confetti, then fine dust, a dirty rover and small rocks](/assets/images/blog/real-film-three-fakes.jpg)

## What you need for the skill

| Tool | Why | How to get it |
|---|---|---|
| [Claude Code](https://claude.com/claude-code) | It reads your sentence and builds the scene | Terminal, or the Code tab of the Claude desktop app |
| [Blender 4.2 or newer](https://www.blender.org/download/) | It makes the pictures | Free |
| Python 3 | It runs the small helper scripts | [python.org](https://www.python.org/downloads/) |

You do not need other packages or an API key. I made and tested the skill on a Mac mini M4 with Blender 5.3.

## Step 1: install the skill

Pick one of these three ways.

### The easy way: let Claude Code do it

Open Claude Code and paste this:

<pre style="white-space:pre-wrap"><code>Clone https://github.com/Robj1925/claude-real-film and copy its real-film folder into ~/.claude/skills. Then check that Blender 4.2 or newer and Python 3 are on this computer.</code></pre>

### The zip file

1. [Download real-film.zip](https://github.com/Robj1925/claude-real-film/releases/latest/download/real-film.zip).
2. Unzip it.
3. Put the folder `real-film` in `.claude/skills` in your home folder. If the folders `.claude` and `skills` are not there, make them.

On a Mac, a folder that starts with a dot is hidden. Press **Command + Shift + .** in Finder to see it.

### The terminal way

<pre style="white-space:pre-wrap"><code>git clone https://github.com/Robj1925/claude-real-film.git
mkdir -p ~/.claude/skills
cp -R claude-real-film/real-film ~/.claude/skills/</code></pre>

When you are done, start a new Claude Code session, so it finds the skill.

## Step 2: write one sentence

This is the sentence from the video:

<pre style="white-space:pre-wrap"><code>real-film: an unfinished chess game at night, lit by one candle</code></pre>

Claude tests your computer and writes a short plan. Nothing happens until you say yes. Then it gets real 3D scans, makes a first picture, and repairs it again and again.

![The chess game: the first picture is much too dark, the last one looks like a photo](/assets/images/blog/real-film-chess-first-last.jpg)

The left picture is the first one. The right picture came 14 rounds and 28 minutes later.

## The seven steps

1. **Check the computer.** One test picture shows what it can finish in one night.
2. **Plan it like a film.** The story, the light, the lens and real photos that show the look.
3. **Real things first.** Real scans and real photos, not shapes made from code.
4. **Fix what looks fake.** Three things, worst one first, one at a time.
5. **Test the movement.** A small clip shows jumps and wheels that seem to turn backwards.
6. **Let it render.** Claude tells you the total hours before it starts.
7. **Add the sound.** The place, the thing, and every hit on the exact picture.

## One more tip: use a second Claude as the critic

In the video, a second Claude gave the first test film 5.5 out of 10, and it found two faults that the first one did not see. Open a new session, so it does not know your plan, and send this with your picture or film:

<pre style="white-space:pre-wrap"><code>You have never seen this film. Be strict. Give it a score from 1 to 10, and tell me what looks wrong, worst first.</code></pre>

## Where the real things come from

| What | Source |
|---|---|
| Moon soil, rocks, furniture and candles | [Poly Haven](https://polyhaven.com/), free for any use (CC0) |
| The rover | [NASA 3D Resources](https://github.com/nasa/NASA-3D-Resources), free |
| The valley | [Apollo 17 height map](https://data.lroc.im-ldi.com/lroc/view_rdr_product/NAC_DTM_APOLLO17_2M) (NASA/GSFC/Arizona State University) |
| The Earth and the Apollo photos | [images.nasa.gov](https://images.nasa.gov) |

NASA does not sponsor or endorse this video or the skill.

## If something goes wrong

- **Claude does not use the skill.** Start a new session. Then check that the file is at `.claude/skills/real-film/SKILL.md`. Some unzip tools make a folder inside a folder.
- **"Blender: not found."** Install Blender in the normal place. If it is somewhere else, tell Claude the path.
- **It takes too long.** Ask for a picture first, not a film. A picture takes minutes, a film takes hours.
- **A person, a face or an animal looks wrong.** Take it out. Everybody knows what they look like, so everybody sees the mistake.
- **Nothing happens in a normal Claude chat.** Blender runs on your computer, so use Claude Code.

The skill has the MIT license, so you can use your pictures and films in your own videos.
