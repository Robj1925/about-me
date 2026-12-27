---
title: "AI Motion Graphics With Claude and Google Flow: 6 Prompts to Copy"
date: "2026-12-25"
excerpt: "Turn one clip you like into your own motion graphics video. Claude reads the style and writes the scenes, Google Flow makes the clips. All 6 prompts are here."
thumbnail: "assets/images/blog-thumbnails/google-flow-motion-graphics-claude-prompts.jpg"
tags:
  - Google Flow
  - Claude
  - Motion Graphics
  - AI Video
  - Gemini Omni
guide: true
---

This page has every step and all 6 prompts to make a motion graphics video with Claude and Google Flow. You need no animation skills and no After Effects.

Get the Claude Code skills that edit my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![Six paper collage scenes from the test video: a phone, a surprised face, a brain on gears, a closed door, a red timer and a desk, each with a two word title](/assets/images/blog/google-flow-motion-graphics-city-scenes.jpg)

These are the 6 scenes from my test at 720p. Google Flow made them from scene prompts that Claude wrote. I removed some small writing from scene 1 in the edit.

## How it works

1. You find one clip with a style you like.
2. Claude studies the clip and writes the style in one sentence.
3. Claude writes a short script and turns it into 6 scenes.
4. Google Flow makes each scene as a 6 second clip.
5. Claude Code joins the clips and times them to your voice. Without a voice file, it makes a silent video.

## What you need

- [Claude](https://claude.ai), to read the style and write the prompts
- [Google Flow](https://flow.google.com), with the Omni 1.2 Flash video model
- [Claude Code](https://claude.com/claude-code) and [FFmpeg](https://ffmpeg.org), to join the clips. A normal video editor also works.

## What it costs in Flow

A free Flow account gets 50 credits a day. Omni 1.2 Flash costs 1 credit for each second at 360p, and 3 credits for each second at 720p (for clips up to 10 seconds).

| 6 second clips | 360p | 720p |
|---|---|---|
| 1 scene | 6 credits | 18 credits |
| 6 scenes | 36 credits | 108 credits |
| Days on a free account | 1 | 3 |

At 360p, one free day pays for the full video and 2 retakes. Start there, and make the clips again at 720p when you like the result. New clips never move exactly like the old ones, so check them again.

## Step 1: find a style

Search Pinterest for "motion graphics" and pick one clip. Look for big text, one main object in each scene, and several layers that move at different speeds. A clip with little movement gives you a video with little movement.

Save the clip as an MP4. I use [yt-dlp](https://github.com/yt-dlp/yt-dlp):

```bash
yt-dlp -o reference.mp4 "PASTE THE PINTEREST LINK"
```

Use the clip only to study the style. Do not post it, and do not copy its words, logos or characters.

## Step 2: let Claude read the style

Open a new Claude chat, attach the MP4 and send this prompt.

**Prompt 1: read the style**

<pre style="white-space:pre-wrap"><code>Study the video I attached. Take frames from the full length, not only the start.

Write a short style sheet with these parts:
1. Background colors and accent colors, with hex codes.
2. Depth: how many layers there are, and what is in the back, the middle and the front.
3. Objects: what kind, how big, and what their edges and shadows look like.
4. Text: weight, size, position, and how the words come in.
5. Movement: how many things move at the same time, how fast, and what the camera does.
6. How one scene changes to the next.

Then write one STYLE LINE. It is one sentence of 60 to 90 words that describes only the look: background, layers, objects, text, texture, light and motion. Use color names in the STYLE LINE, not hex codes. Do not use brand names, real people or words from the video.</code></pre>

Save the style line in your notes. You can use it again for each new video. The color names are important: when my scene prompt had hex codes in it, Flow put the codes on small labels in the picture.

## Step 3: write the script

Stay in the same chat. Change the topic, then send it. If you have your own script, add a Show note and a Title to each line and skip this step.

**Prompt 2: write the script**

<pre style="white-space:pre-wrap"><code>Write a voiceover script for a vertical video of about 25 seconds.

Topic: [YOUR TOPIC]

Rules:
- Exactly 6 lines. Each line is 10 to 13 words and has one idea.
- Each line must have one real object that a camera can show.
- Line 1 names a problem the viewer knows. Line 4 is the turn. Line 6 tells the viewer what to do today.
- Simple words. No made up numbers.

After each line, write "Show:" with the main object and one strong action, and "Title:" with 2 or 3 words.</code></pre>

This is one line from my script:

> The fix is not more willpower. It is one closed door.
>
> **Show:** a tall wooden door, half open. Phones, bells and speech bubbles fly at it, the door slams shut, and they all bounce off.
>
> **Title:** CLOSED DOOR

## Step 4: turn the script into scenes

Stay in the same chat, and write "use the one above" in the two slots.

**Prompt 3: make the scenes**

<pre style="white-space:pre-wrap"><code>Turn my script into 6 video prompts for Google Omni Flash. One script line is one scene of 6 seconds.

STYLE LINE: [PASTE YOUR STYLE LINE, OR WRITE "use the one above"]
SCRIPT: [PASTE YOUR SCRIPT, OR WRITE "use the one above"]

Write each scene as one paragraph, in this order:
1. "SCENE 01", then the format: silent video with no audio, vertical 9:16, 6 seconds, one continuous shot, fast and full of movement.
2. The STYLE LINE, word for word, the same in each scene. Use color names and no hex codes.
3. Four depth layers that move at different speeds. Back: the world of the style line, large, right behind the main object, from side to side. Middle: 5 to 20 small objects that belong to the scene. Main: one big object, about 60 percent of the frame height. Front: things that pass close to the camera.
4. Timeline. 0.2 to 1.4 seconds: the main object and the small objects come in, with overshoot and bounce. 1.4 to 2.2 seconds: the title slams in. 2.2 to 4.8 seconds: the strong action from "Show".
5. Several things move at the same time in every moment, and nothing stands still.
6. One camera move that follows the action.
7. The title: two lines in the upper third, in the letter style of the style line. These are the only words in the video, and each word appears one time. No small print, no numbers, no color codes, no other letters.
8. The end: from 4.8 to 5.3 seconds, the camera whips upward with heavy motion blur, and the blur fills the full frame until 6 seconds. Scene 06 has no whip. It keeps the title and the main object in the frame.
9. The last words: No logos, no brand names, no famous people. The video is completely silent. No sound effects, no music, no voiceover.

Each prompt must work alone, so do not write "same as before". Put all 6 scenes in one code block with an empty line between them.</code></pre>

Three rules here are important:

- **Many things move together.** My first prompt said that only one thing moves at a time, and the videos looked basic. This version has 4 layers and a camera move.
- **The title is 2 or 3 words.** AI video can repeat or break longer text.
- **The camera whips away at 4.8 seconds.** The blur hides the cut to the next scene.

## Step 5: make scene 1 by hand

Test one scene before you spend credits on all of them.

1. Open Flow and click **New project**. If the **Agent** switch in the prompt box is on, turn it off.
2. Click the settings next to the prompt box. Pick **Video**, **9:16**, **Omni 1.2 Flash**, **360p**, **6 seconds** and **x1**.
3. Paste only SCENE 01 and send it.

Play the clip and check three things:

- Does it look like your reference clip? If not, tell Claude what is wrong and ask for a new style line.
- Is the title correct, and is there no other writing in the picture?
- Is the world behind the object big enough? In my first scene at 720p the city was too small.

If something is wrong, tell Claude before you make the other scenes. I sent this:

<pre style="white-space:pre-wrap"><code>I tested SCENE 01. It looks good, but two things are wrong:

1. [WHAT IS WRONG, for example: color codes show up as small labels in the picture]
2. [WHAT IS WRONG, for example: the city behind the main object is too small]

Correct this and change nothing else. Give me SCENE 02 to SCENE 06 again in one code block with an empty line between them.</code></pre>

## Step 6: let the Flow Agent make the rest

Turn on the **Agent** switch in the prompt box. Send this prompt with SCENE 02 to SCENE 06 below it. If you want 720p, change it in the first line.

**Prompt 4: make the clips**

<pre style="white-space:pre-wrap"><code>Generate every scene below as its own video. Omni 1.2 Flash, 9:16, 6 seconds, 360p, one output for each scene. Every video is completely silent: no sound effects, no music, no voiceover. Do not change the prompts.</code></pre>

The agent shows the number of videos and the credits before it starts. Check that it says 5 videos and the correct price (30 credits at 360p, 90 credits at 720p), then click **Approve**. Do not click "Always approve in project", because then it can spend credits without asking.

Then name the clips, so they stay in the correct order.

**Prompt 5: name the clips**

<pre style="white-space:pre-wrap"><code>Rename every video in this project with the scene number at the start of its own prompt. The video with the prompt "SCENE 01" becomes Scene 01, the video with the prompt "SCENE 02" becomes Scene 02, and so on. Include the one I made by hand. Do not generate anything.</code></pre>

Watch each clip one time and read the text. If a word is wrong, make only that scene again. Then open the menu with the three dots at the top right and click **Download project**. You get all 6 clips in one ZIP file.

## Step 7: join the clips

Put the 6 clips in one new folder. If you want a voice, record the 6 lines with a short pause after each one, or make them with an AI voice. Put that file in the folder too. Open Claude Code in the folder and send this prompt.

**Prompt 6: join the video**

<pre style="white-space:pre-wrap"><code>This folder has my clips, Scene 01 to Scene 06. Use FFmpeg to join them in order into one vertical video, 1080x1920 at 30 fps. Do not change the original clips.

1. Check the words in each clip first. Tell me if a word is wrong or repeated, or if other writing shows, for example a color code.
2. Remove the sound from every clip.
3. Use Scene 01 to Scene 05 from the first frame to 5.2 seconds. The camera whips away there, so cut inside the blur. Use all of Scene 06.
4. If there is a voice file, use it as the only sound. It has one line for each scene. Find the lines by the pauses, and make each pause between two lines 0.2 seconds long. Change the speed of each clip so that its full action fits its line. Never cut more off a clip to make it fit. Hold Scene 06 for 1 second after the last word.
5. If there is no voice file, keep the normal speed and make a silent video.
6. Fade out the last 5 frames and save the video as final.mp4.

Then look at the frames around each cut and tell me if an action is missing.</code></pre>

An older version of this prompt cut the end of each clip to fit the voice, and two scenes lost their best action. This version changes the speed of the clips, so the full action stays in.

In my test, it took about 4 minutes and made a video of 21 seconds. Two things to know:

- Claude Code can ask for, or download, a small speech to text model (about 150 MB) to find your lines.
- In one clip, the camera moved away later than 5.2 seconds, so that cut was hard. Claude Code tells you this. Ask it to end that scene a little later.

My finished video also has sound effects, extra paper letters and other transitions. I added those in a separate edit. Prompt 6 gives you the clean base.

## Use it again

For a new video in the same style, open a new chat and send Prompt 3 with your saved style line and a new script. For a new style, start again at Step 2 with a different clip. Keep your style lines in one note, and give each one a name.

## Good to know

- **Frame rate.** Flow makes the clips at 24 frames per second, even if the prompt asks for 30.
- **Sound.** The prompts ask for silent clips. In my last test, Flow still added sound to all 6. Prompt 6 removes the sound of the clips.
- **Color codes.** A hex code in a scene prompt can appear as text in the picture. Use color names in the scene prompts.
- **Upscale.** On a free account, the 720p upscale of a 360p clip is locked. Make the clip at 720p instead.
- **Colors.** The colors come close to your reference, but they are not exact.
- **Prices change.** Check the credit number in Flow before you send a prompt.
