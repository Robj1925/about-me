---
title: "5 Free Claude Skills That Animate Anything: All the Links"
date: "2026-11-28"
excerpt: "Every link from my video on 5 free Claude Code skills and connectors that animate pixel effects, logos and app animations, explainer videos, cartoons and 3D on your own footage, with the install command for each."
thumbnail: "assets/images/blog-thumbnails/5-free-claude-skills-that-animate-anything.jpg"
youtubeId: "6NP1-wOAdwY"
tags:
  - Claude Code
  - Claude Skills
  - Animation
  - Blender
  - Open Source
  - AI Tools
guide: true
---

Get the setup guides and prompts for all five in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

1. PixelFX (pixel art game effects): [github.com/patch-gg/pixelfx](https://github.com/patch-gg/pixelfx)
2. Lottie (logos and app animations): [github.com/diffusionstudio/lottie](https://github.com/diffusionstudio/lottie)
3. Animate (explainer videos): [github.com/cth9191/animate](https://github.com/cth9191/animate)
4. What If Animation (cartoon episodes): [github.com/kelano86/what-if-animation](https://github.com/kelano86/what-if-animation)
5. Blender MCP, official Blender Lab connector (3D on your own footage): [projects.blender.org/lab/blender_mcp](https://projects.blender.org/lab/blender_mcp)

Community Blender options I mention in the video:

- Blender MCP add on by ahujasid: [github.com/ahujasid/blender-mcp](https://github.com/ahujasid/blender-mcp)
- 94 Blender skills by arjun988: [github.com/arjun988/blender-skills](https://github.com/arjun988/blender-skills)

Honorable mentions:

- Remotion's official Claude Code plugin: [github.com/remotion-dev/claude-code-plugin](https://github.com/remotion-dev/claude-code-plugin)
- HyperFrames: [github.com/heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)
- Motion Skills: [github.com/iart-ai/motion-skills](https://github.com/iart-ai/motion-skills)

## Which one to use

| You want to animate | Use |
| --- | --- |
| Game effects and pixel art | PixelFX |
| Logos, icons and app animations | Lottie |
| Explainer videos | Animate |
| Cartoon episodes | What If Animation |
| 3D on your own footage | Blender MCP |

## 5. PixelFX

244 pixel art effects for games (fire, frost, hits), each one acted out with wind up, freeze on contact and recovery. Ask for a new effect in a new colour and it drafts, renders, looks at the result and fixes it. It exports a sprite sheet for game engines, or a GIF or MP4 for video. MIT, 9,744 stars on November 28, 2026.

```text
/plugin marketplace add patch-gg/pixelfx
/plugin install pixelfx@pixelfx
```

Full guide: [PixelFX setup guide](/blog/pixelfx-claude-code-pixel-vfx-setup-guide.html)

## 4. Lottie

Text to Lottie by Diffusion Studio makes Lottie files, the animation format apps and websites use for loaders, icons and logo reveals. A local player shows every change while Claude edits, and it exports a zip you can drop into a site or an app. MIT, 5,835 stars on November 28, 2026.

```bash
npx skills add diffusionstudio/lottie
```

Catch: blurs and shadows from an SVG get rebuilt, so check the frames.

Full guide: [Text to Lottie setup guide](/blog/lottie-claude-code-skill-setup-guide.html)

## 3. Animate

A full explainer video from one prompt, in 7 styles, all drawn in code. It shows you a storyboard first, and after you approve it, it renders the final MP4. Voiceover is optional (ElevenLabs), and when you use it the animation is timed to the words. MIT, 2,332 stars on November 28, 2026.

You need Node, Playwright with Chromium, and ffmpeg. Then in Claude Code:

```text
/plugin marketplace add cth9191/animate
/plugin install animate@animate
```

Catch: expect to ask for a few fixes. It is rarely one prompt and done.

Full write up: [This free Claude Code skill makes animated videos](/blog/this-free-claude-code-skill-makes-animated-videos.html)

## 2. What If Animation

15 to 25 second stick figure cartoon episodes from one "What if" line. Every frame is code and the character is a code puppet, so it never changes between shots. It checks the facts and searches YouTube first, so your idea is not a copy. MIT, 412 stars on November 28, 2026.

```bash
git clone https://github.com/kelano86/what-if-animation ~/.claude/skills/what-if-animation
```

Cost: voice and sound use ElevenLabs credits (about 150 to 250 per episode, per the README). ElevenLabs has a free tier.

Full guide and tutorial video: [Make What If animations with Claude Code](/blog/make-what-if-animations-with-claude-code.html)

## 1. Blender MCP

Blender's own team made an official connector, so Claude Code can drive Blender. Blender is free. I used it to put 3D text and objects into my own talking head footage, like the yellow balloon "16000" that slams in behind my head.

How I use it:

1. Make an AI reference image of the effect you want.
2. Claude builds it in 3D from that image.
3. It shows you one frame to approve.
4. After you approve, it renders the whole shot. This took about 10 minutes on my Mac mini.

Catches:

- Blender must be open while Claude works.
- It runs Claude's code inside Blender with no safety checks, so use a test file.
- Heavy scenes need a strong computer.
- In Blender, turn on Preferences > System > Allow Online Access, or the add on will not start.

## Watch out

- The skills are free, but Claude Code needs a paid Claude plan.
- What If Animation and the Animate voiceover use ElevenLabs credits.
- Star counts change every day. I checked them on November 28, 2026.

Sources: the README of each repo above and the Blender Lab project page (checked November 28, 2026).
