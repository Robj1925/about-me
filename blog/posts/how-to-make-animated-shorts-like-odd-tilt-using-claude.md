---
title: "How to Make Animated Shorts Like Odd Tilt Using Claude"
date: "2026-12-01"
excerpt: "How to set up the free Claude Blender Shorts repo and let Claude Code write, voice, build, check and render a 3D invention story Short in the style of Odd Tilt, from one object name."
thumbnail: "assets/images/blog-thumbnails/how-to-make-animated-shorts-like-odd-tilt-using-claude.jpg"
youtubeId: "okf24aAlRoc"
tags:
  - Claude Code
  - Claude Skills
  - Blender
  - Animation
  - YouTube Shorts
  - Open Source
guide: true
---

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Video walkthrough: [youtu.be/okf24aAlRoc](https://youtu.be/okf24aAlRoc)
- Repo: [github.com/Robj1925/claude-blender-shorts](https://github.com/Robj1925/claude-blender-shorts)
- Blender (free): [blender.org/download](https://www.blender.org/download/)
- Characters and animations by Quaternius (CC0): [quaternius.com](https://quaternius.com)

## What it is

Odd Tilt is a channel with over 286,000 subscribers and only 80 videos (checked November 30, 2026). Every video uses the same format: how you invented something. Their top Shorts have 19M, 15M, 7.9M and 6.1M views.

Claude Blender Shorts is my free repo that makes Shorts in that style. You type one object. Claude Code writes the invention story, makes the voice on your computer, builds and animates the scene in Blender, checks its own frames, adds captions and sound, and gives you a finished 1080x1920 mp4.

My demo is "How you invented the fence": 32.6 seconds, 104 words, 17 shots. I did not open Blender once.

Nobody knows how Odd Tilt makes their videos. This is a Short in the same style, made a different way.

What it costs: nothing extra. Blender is free, the characters and animations are CC0 from Quaternius, the voice (Kokoro) runs on your computer and the sounds are CC0. There is no API key and no AI video model. You need a paid Claude plan for Claude Code.

## Setup guide

You need [Claude Code](https://claude.com/claude-code), Blender 4.2 or newer (tested on 5.3), Python 3.10 or newer, and ffmpeg (`brew install ffmpeg`, or `sudo apt install ffmpeg` on Linux).

### Step 1: get the kit

```bash
git clone https://github.com/Robj1925/claude-blender-shorts.git && cd claude-blender-shorts
python3 kit/setup.py
```

Setup makes a `.venv` and downloads the free 3D people, 43 animations (like walking and jumping) and the voice model, about 520 MB in total. If a download fails, it prints the page to get the file from by hand.

You do not need to know Blender. Blender runs in the background: Claude writes the code and Blender renders it.

To test it without Claude:

```bash
python3 kit/make.py fence preview      # out/fence/preview.mp4
```

Then open Claude Code in the folder. The two skills load by themselves.

### Step 2: pick an object

Type `/short-ideas` and Claude gives you five ideas. It only gives you objects that pass three rules:

1. It is an everyday object that everybody knows.
2. You understand it from one picture.
3. You can build it up in four or five steps, and every step fixes one problem.

I picked the fence. Its steps: a line of rocks, then a rope, then boards, then pointed pickets, and last a gate.

### Step 3: the script

Type `/make-short` and your object, for example `/make-short the fence`. Claude writes the script first and waits for your OK.

Every one of these videos tells the same story in six parts:

1. Somebody keeps causing you a problem. In mine, your neighbor keeps walking through your yard.
2. You fix it in the simplest way. You put down rocks.
3. The fix fails. He steps over the rocks.
4. You upgrade it. This repeats two or three times: rope, then boards.
5. One time, the calm narrator loses it and shouts.
6. You end up with the real invention: the fence with a gate.

The wording follows rules too:

- Every fix starts with "So". Every problem starts with "But" or "Except".
- When a fix works, the narrator says one word, like "Clever" or "Genius".
- The first line is about a person, not the object. Mine is "Your neighbor never says hi."
- The last line comes back to it: "You still don't say hi."

The script is about 100 words, so the video is 30 to 40 seconds long.

### Step 4: the voice and the scene

Claude makes the voice on your computer, so you pay for no voice credits. You can also record a line with your own voice: save it as `stories/<slug>/voice/<line number>.wav` and it replaces the generated line.

The voice gives Claude the exact time of every line. Claude times the animation to that, so each part appears on the word that names it.

Then Claude builds the scene. The people come from the free pack, and every object is made from simple shapes like boxes and cylinders.

This is why the format works so well with AI. The faces do not act, nobody builds anything with their hands, and the parts snap into place by themselves. Faces and hands are what AI gets wrong, and this format does not need them.

### Step 5: Claude checks its own work

This is the step that makes the video good. Before it renders, Claude renders one still picture for every shot, puts them all on one sheet (`contact.jpg`) and looks at that sheet.

In a real first draft of my second video (a ladder), the neighbor was outside the picture in the first shot, and in another shot I was standing in front of the crates, so you could not see them. Claude saw both problems on the sheet and fixed them. It took three rounds before the video was right.

### Step 6: render

A preview takes about 6 minutes. The full quality video takes about 10 minutes on my Mac mini M4 (measured 9 minutes 20 seconds). Claude adds the captions and the sound effects: the captions show one to three words at a time, and every action gets a sound.

`/make-short` stops for you twice, at the script and at the preview. Here is what it runs:

| Step | Command it runs | Result |
| --- | --- | --- |
| Script | writes `stories/<slug>/story.json` | 95 to 115 words, 6 parts |
| Voice | `kit/make.py <slug> voice` | `voice.wav` and the time of every line |
| Scene | writes `stories/<slug>/scene.py` | people, props, cameras, sounds |
| Self check | `kit/make.py <slug> stills` | `contact.jpg`, which Claude reads and fixes |
| Preview | `kit/make.py <slug> preview` | half size mp4 |
| Final | `kit/make.py <slug> final` | `out/<slug>/<slug>.mp4` |

## Next to a real Odd Tilt video

Theirs has more detail in the faces and in the rooms. Mine uses the same story formula, and it took me one sentence.

## Make it yours

`world.json` sets the world of your videos in one file: who causes the trouble, how the people look and which voice it uses. Keep the same people in every video, so viewers come back to see what happens to them next.

To test the skill, I gave it to a new Claude Code session with no help from me and asked for a ladder. It made a 34 second video, and the preview took six and a half minutes. It is not perfect: the climbing is a walking animation that moves up, because the free pack has no climbing animation.

The story rules are in `docs/format.md`, the scene API in `docs/api.md`, and all 43 actions with pictures in `docs/actions-1.jpg` and `docs/actions-2.jpg`.

## Watch out

- The free pack has 43 animations, and the mouths do not move when the narrator talks.
- The look is simple and clean. It is not realistic.
- You still must read the script and watch the preview. Making the joke funny is your job.
- Claude Code needs a paid Claude plan. Everything else is free and runs on your computer.

Sources: [repo and README](https://github.com/Robj1925/claude-blender-shorts) (checked December 1, 2026), the Odd Tilt channel page (checked November 30, 2026).
