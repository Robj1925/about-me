---
title: "The Moss Keeper: What Is Inside the Viral 'Pure Code' AI Anime File"
date: "2026-11-14"
excerpt: "The Moss Keeper went viral as an anime made in pure code. I opened the 48 MB HTML file. It is a small video player around one finished MP4. Here is what is proven, what is not, and how to check it yourself."
thumbnail: "assets/images/blog-thumbnails/moss-keeper-pure-code-anime-file-check.jpg"
tags:
  - AI Video
  - AI Animation
  - Claude
  - Fact Check
  - Open Source
guide: true
---

This page is the guide for The Moss Keeper, the viral "pure code" anime file from my video, with what I found inside it.

Get the AI workflows I use to make my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Watch it live: [chetaslua.github.io/moss-keeper](https://chetaslua.github.io/moss-keeper/)
- Repo: [github.com/ChetasLua/moss-keeper](https://github.com/ChetasLua/moss-keeper)
- The author's post: [x.com/chetaslua/status/2117169796290916732](https://x.com/chetaslua/status/2117169796290916732)
- An independent unpack of the file: [github.com/Nemo-010/moss-keeper-unpacked](https://github.com/Nemo-010/moss-keeper-unpacked)

## What it is

The Moss Keeper is a short anime scene by ChetasLua: at sunrise an old, overgrown giant wakes in a forest and rises into a golden sky. The author posted it on X on November 2, 2026, with the words "THIS IS PURE CODE" and "one shotted this video". The post had 2,460,085 views on December 1, 2026.

The repo has two files: a README and one `index.html` of 48,259,444 bytes (about 48 MB). It had 299 stars on GitHub on December 1, 2026.

## What is inside the file

I downloaded `index.html` and read it without running it. It has three parts:

- **About 9 KB of HTML, CSS and JavaScript.** This is a custom video player: play and pause, seek bar, fullscreen and a sound toggle. It also draws a live film grain layer on a small canvas. That grain is the only code in the page that makes pixels.
- **One JPEG poster image** (227,366 bytes).
- **One finished MP4** (35,960,319 bytes), stored as base64 text. At load, the player decodes it into a video Blob and plays it.

The MP4 is H.264 at 1920x1040, 24 fps, with AAC audio, 80.67 seconds long. Its encoder tag is "Lavc60.31.102 libx264", which is ffmpeg.

The README says the same: "The film is embedded in the page as base64 MP4 and decoded into a Blob at load time." The independent unpack found that "nothing but base64 was hidden".

## What is proven and what is not

- **Proven:** the file is one HTML page with a player and an 80 second MP4. It works offline in any browser.
- **Not proven: how the frames were made.** The "pure code" claim is from the author's X post only. The README does not say it. The repo has no generator code and no prompt. A newsletter wrote that no video model was involved, but the file cannot show that.
- **Not proven: the model.** The README says "Made with Fable 5.5". On November 5, 2026, Anthropic's models page listed Claude Fable 5.1 as the newest Fable, and no Anthropic post named a Fable 5.5. The repo's commit is co authored by Claude Opus 5.5.
- Two open issues on the repo ask how much it cost and which skill was used. Neither had an answer on December 1, 2026.

## How to check it yourself

1. Watch the film on the [live page](https://chetaslua.github.io/moss-keeper/).
2. Download `index.html` from the [repo](https://github.com/ChetasLua/moss-keeper) and open it in a text editor (it is large, so give it a moment).
3. Find `<script type="text/plain" id="reel">`. The long text inside it is the base64 MP4.
4. Find the `decode()` function. It turns that text into a `video/mp4` Blob for the player.
5. Or read the [unpacked repo](https://github.com/Nemo-010/moss-keeper-unpacked), which has the extracted film, the poster and the readable player source.

## Watch out

- The repo has no license file. The README says "Feel free to copy it, remix it, and learn from it", but there is no formal license.
- Animation made in code is real. This file just does not show how this film was made.
- View and star counts change every day.

Sources: the [Moss Keeper repo](https://github.com/ChetasLua/moss-keeper) and the author's X post (read on December 1, 2026), my own inspection of `index.html` (November 5, 2026), the [unpacked repo](https://github.com/Nemo-010/moss-keeper-unpacked), and Anthropic's models overview (checked November 5, 2026).
