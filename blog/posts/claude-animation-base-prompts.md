---
title: "Claude Animation Base: Setup and Every Prompt From My Video"
date: "2026-12-16"
excerpt: "How to set up the free Claude Animation Base kit, the exact prompts from my video, and the 4 mistakes it fixes when Claude makes cartoons on its own."
thumbnail: "assets/images/blog-thumbnails/claude-animation-base-prompts.jpg"
tags:
  - Claude Code
  - AI Animation
  - Cartoon Animation
  - Content Creation
guide: true
---

This page has the setup steps and every prompt from my video on the free Claude animation skill, [Claude Animation Base](https://github.com/JohnHeibel/ClaudeAnimationBase) by John Heibel (MIT license).

Get the Claude Code skills that edit my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## What it fixes

When you ask Claude Code for a cartoon with no instructions, you usually get the same 4 mistakes:

1. **Nothing happens.** The character moves, but there is no story and no payoff.
2. **Plain shapes.** Flat boxes and blurry blobs that look like an old Flash game.
3. **One shot.** No cuts and no transitions. It just starts and stops.
4. **The same face.** The expression never changes.

The kit has one instruction file, `ANIMATION_GUIDE.md`, with 7 rules that fix these: something happens in every shot, paint everything with brush strokes, every seam gets a transition, faces act, and the timing rule, which the guide says AI gets wrong most often. It also makes Claude write a storyboard before any code and check its own frames on contact sheets before the final render.

## Setup

You need three things on your computer: Node.js, Google Chrome and ffmpeg. Then run:

```bash
git clone https://github.com/JohnHeibel/ClaudeAnimationBase
cd ClaudeAnimationBase
npm install
claude
```

Claude does not read the guide by itself, so start every prompt with "Read ANIMATION_GUIDE.md".

No dedicated graphics card? The watercolor fills render slowly (seconds per frame). The creator suggests asking Claude to swap them for something lighter.

## The prompt from the side by side

Same request as the "before" clip. The only added words are the first part.

```text
Read ANIMATION_GUIDE.md, then make a 15-second video of Clawd trying to catch a butterfly.
```

## Prompt 1: tell it the story

A one line prompt works, but a short story gives Claude more to act out.

```text
Read ANIMATION_GUIDE.md. Make a 20-second video: Clawd is a video editor at 2 AM. A huge pile of film reels falls on the desk. Clawd panics, then gets an idea, and the reels fly onto the screen as one finished film. End on Clawd asleep on the keyboard, happy.
```

## Prompt 2: storyboard first

Check the story before Claude spends time rendering.

```text
Read ANIMATION_GUIDE.md. I want a 15-second video of Clawd trying to catch a butterfly. Show me the storyboard first and wait for my OK before you write any code.
```

Then reply with your change (for example, "make the butterfly land on his nose at the end"), and say OK.

## Prompt 3: turn up the effort

Use the same prompt at a higher effort setting. The creator says higher effort gives more detailed and extravagant scenes, and all of his test videos used extra high effort. It takes longer and uses more of your plan.

## Limits

- Slow without a graphics card.
- Higher effort takes longer and uses more usage.
- 2D by default: the guide tells Claude never to fake 3D, unless you ask for it.
- No text in the picture by default, for the same reason: show it, don't write it.
