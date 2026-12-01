---
title: "I Fully Automated My Shorts Editing With Claude Code"
date: "2026-11-30"
excerpt: "I gave Claude Code 3 minutes and 21 seconds of raw footage and it edited the whole Short: cuts, green screen, graphics, captions and sound. Here are the 6 steps, from the script to the frame by frame check, plus the limits."
thumbnail: "assets/images/blog-thumbnails/i-fully-automated-my-shorts-editing-with-claude-code.jpg"
youtubeId: "2ALPNLh7U5Y"
tags:
  - Claude Code
  - Video Editing
  - AI Video Editing
  - YouTube Shorts
  - Claude Skills
---

This Short got over 30,000 views (34,600 on Instagram), and I did not open an editor for it. All I gave Claude Code was raw footage of me talking: 3 minutes and 21 seconds, flubs and all.

It cut the takes, removed the green screen, built the graphics, captions and sound, and at the end it checked its own work. The result is a 53 second Short. Here is every step, using the real files from that edit.

The Short is about The Moss Keeper by @chetaslua. The editing style it copies is Nick Saraev's (@nickautomates).

## Step 1: the script is the edit plan

Normally the edit starts after you finish recording. In my case it starts before I record. Every spoken line in my script starts with a mic marker, so Claude knows exactly which words belong in the final video.

I record in my own [Recording Studio](https://recording-studio-7vg.pages.dev/), which records the horizontal and the vertical version at the same time. I say every line until it comes out clean.

That is the problem: you get a lot of messed up takes. This Short had 26 attempts for 154 words. Editing that by hand is the boring, slow part.

## Step 2: cut the takes against the script

After I finish recording, I give the recording to Claude Code (my `/short-form-edit` skill). It gets the word timestamps and finds the best take of every line. On this Short it kept 22 takes and matched 150 of the 154 script words.

It matches by sound, too. It heard "chetas" and still mapped it to ChetasLua.

Before it renders, it prints what the final will say, so I can read it in about 10 seconds. The 3:21 of raw footage became 53 seconds. The joins between clips overlap, so you never hear a cut.

## Step 3: the green screen

I record on a green screen in a small room. A normal key leaves green edges and eats my mic.

So the skill cuts me out frame by frame with a matting model. It keeps the mic and puts me into a new background.

## Step 4: the graphics

This is the part people ask about: how does Claude Code make Nick style graphics?

1. From my words it makes a cue table: every word with its exact time, and which graphic goes on which word.
2. Claude writes the graphics as one web page, one beat per spoken line, and records real sites for proof.
3. Each graphic lands on its own word.

The problem: a graphic can land on my head. So the layout comes last, and Claude checks the real frames before it accepts it. This Short has 24 graphic beats: 13 full screen takeovers, 8 card pops and 3 full face beats.

## Step 5: captions and sound

The captions come in cards of 1 to 4 words with one accent word, and they move off any graphic that is in the way.

Claude cannot hear. So a second tool listens to the mix and reports sounds that are late or too quiet. This Short has 102 sound effects, the voice is levelled, and the mix is mastered for phones.

## Step 6: it checks its own work

This is the most important step. At the end, Claude audits every frame against the style it copies: cuts per 10 seconds, words per caption card and still frames. On this Short it measured 4.3 cuts per 10 seconds and 2.3 words per card.

The audit also said 48% of the frames were still. That is why I added punch ins later.

It also picks the most interesting frame in the video, so the first frame works as the thumbnail.

## The limits

- Mac only, for now.
- You need a paid Claude plan.
- The word timestamps use ElevenLabs Scribe, which uses paid credits.
- A green screen helps a lot.
- Machine time is about 15 minutes for a one minute Short.
- It is not "no editing at all". I still write the script and record. I just do not open an editor.

## The full Short

The video ends with the full Short from start to finish, with the raw take in the corner, so you can compare the input and the output.

If you want to go deeper on how this started, read [how I use Claude Code to edit my YouTube videos](/blog/how-i-use-claude-code-to-edit-my-youtube-videos.html) and [Claude Code edits videos without watching them](/blog/claude-code-edits-videos-without-watching-them.html).

The Claude Code skills that edit my Shorts are in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about), along with the workflows I use to automate my content and my business.
