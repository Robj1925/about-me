---
title: "6 Video Edit Styles for Claude Code: Copy the Style Files"
date: "2026-12-27"
excerpt: "Every prompt from the video, plus six edit styles made with Claude Opus 5.6. Each style file has the prompt, the rules and the exact numbers. Copy one and use it on your own video."
thumbnail: "assets/images/blog-thumbnails/six-video-edit-styles-claude-code.jpg"
tags:
  - Claude Code
  - Claude Opus 5.6
  - Video Editing
  - AI Video
  - Prompts
youtubeId: "i8ld6i5RqFo"
guide: true
---

This page has every prompt from my video, in order, and the six edit styles as files. Each style file has the prompt, the rules and the exact numbers, measured from the real edit.

Get the system I use to edit my own videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![Six video edit styles: Case File, Silver Screen, Cutout, Ink, Grid and Knockout](/assets/images/blog/six-edit-styles.jpg)

## Every prompt from the video

You need the Claude app with [Claude Code](https://claude.com/claude-code) and a paid plan. If a paid plan is not possible now, watch [my Short about running Claude Code for free](https://youtube.com/shorts/jop5vyvJ5KQ).

### 1. Install the four free tools

Open Claude Code and send this:

> Check if I have FFmpeg, HyperFrames, Whisper, and Librosa. Install the ones that are missing and test each one on a short clip.

Read what Claude wants to run, then approve it. You do this one time on each computer.

| Tool | What it does |
|---|---|
| [FFmpeg](https://ffmpeg.org/) | Cuts and joins the clips, adds the sound, makes the final file |
| [HyperFrames](https://github.com/heygen-com/hyperframes) | Turns a web page into a video, for titles and graphics |
| [Whisper](https://github.com/openai/whisper) | Writes down every word with its time |
| [Librosa](https://librosa.org/) | Finds the beat in your song |

### 2. Make one folder for one kind of video

Put three things in it: your footage, the videos that you want to copy, and one rules file with the name `CLAUDE.md`. Claude reads that file at the start of every session. Then open the folder in the Code tab of the Claude app and pick Opus 5.6.

### 3. Keep the session clean

Type this command to see how full the conversation is:

> /context

Use one session for one edit. When the video is done, save what you learned in `CLAUDE.md`, close the session and start a new one.

### 4. Turn your idea into a plan

> Make me a skill called edit plan. When I ask for an edit, don't start. First, write what happens in each part with the time, the text, the sound, and what you will not touch. Then wait for my yes.

### 5. Copy a style

Copy the link of an edit that you like and give it to Claude with your own clip. If Claude cannot open the link, put the video file in your references folder. Then send this:

> Study this video frame by frame. Write down every cut, every text, every move, and every sound with the time. Don't build anything yet. When the list is done, make my clip in that style and copy the style only. Their footage, their music, and their logo stay with them.

### 6. Get a second opinion

> Start a new agent that hasn't seen this work yet. Give it my reference and my edit, and list every difference with the time.

A good note has a time and a problem: "At 11 seconds, the arm breaks into blocks."

### 7. Lock the style with numbers

Send this when you love a video:

> This is the look I want to keep. Measure the text size, the length of every shot, the cuts on the beat, and the music level under the voice. Write those numbers into CLAUDE.md as rules, and test every new edit against them first.

### 8. Teach Claude your taste

Send this at the end of every edit:

> Go through all the notes I gave you today and add them to my rules.

### If something is confusing

> What is FFmpeg? Explain it like I'm new and draw me a picture.

## Pick a style

| Style | Use it for | Time for my edit |
|---|---|---|
| [Case File](#case-file) | Podcasts and interviews | 102 minutes |
| [Silver Screen](#silver-screen) | Motivation and stories | 27 minutes |
| [Cutout](#cutout) | A talk with two to four ideas | 56 minutes |
| [Ink](#ink) | Videos with no camera | 51 minutes |
| [Grid](#grid) | Travel and vlogs | 26 minutes |
| [Knockout](#knockout) | Sport and training | 74 minutes |

The times include the fixes. Claude Opus 5.6 made all six on one Mac, and they ran side by side.

<a href="/assets/style-files/six-edit-styles.zip" download>Download all six style files (zip)</a>

## How to use a style file

1. Make a folder for your video. Put your clip in it and name it `raw.mp4`. For Ink, use a voice file named `voice.wav`. For Grid and Knockout, use a folder of clips and one song.
2. Download the style file and put it in the same folder.
3. Open the folder in [Claude Code](https://claude.com/claude-code) and pick Opus 5.6.
4. Send this prompt. Change the file name to the style that you picked.

> Read case-file.md in this folder. Check that I have the tools it needs, and tell me before you install anything. Then follow the prompt in the file.

5. Read the plan that Claude shows you. Change what you do not like, then say yes.
6. Watch the result and send notes with the time and the problem. For example: "At 11 seconds, the arm breaks into blocks."

<h2 id="case-file" style="scroll-margin-top:90px">Case File</h2>

A style for podcasts and interviews. It needs FFmpeg, word times (Whisper), a background remover, and Blender (free) for the paper shots.

<a href="/assets/style-files/case-file.md" download>Download case-file.md</a>

<details>
<summary>Read or copy the full file</summary>

<pre style="white-space:pre-wrap"><code># Style: Case File

For podcasts, interviews and any talk that makes an argument.
Needs: FFmpeg, word times (Whisper), a background remover, and Blender (free) for the paper shots.

## Prompt

Edit raw.mp4 in the Case File style. Read this whole file first.
1. Read the full transcript. Pick one part of 12 to 16 seconds that makes sense on its own. Keep the words in order and do not change what they mean.
2. For each sentence, pick one paper object that proves it: a log, a calendar, a typed line, a marker, a stamp, a check box.
3. Show me a table with time, words, picture, text and sound. Wait for my yes.
4. Build it, check it against the rules, fix it, then show me the video.

## Rules

- Format: 1920x1080, 30 fps. About 20 shots in 16 seconds, so one new shot every 0.8 seconds.
- Mix: about half paper shots, half speaker shots. Never more than two speaker shots in a row.
- Paper: real 3D pages with folds, a real lens with blur, and window blind shadows that move slowly. The camera always glides.
- Typed text: Courier New Bold. One letter every 0.035 seconds, with a key sound on each letter.
- Speaker: background removed, dark blue room, cool grade with warm skin. Slow push in of 4 to 7 percent for each shot.
- Big words: Anton, red #DB130D or off white #EDEBE0, 34 to 47 percent of the screen height, behind the head.
- Small words: Georgia Bold Italic, warm gold #FACC8C.
- Word motion: big words drop in over 5 frames. Small words come out of a blur over 8 frames.
- A wrong idea is typed, crossed out in red, then stamped. The stamp lands on a spoken word.
- Sound: paper slide on each page, pen on each mark, low hit on each big word. The music drops one time, on the turn in the argument.
- End: pull back to show one page in the middle of many, then the light goes down.

## Check before you show me

- Every word on screen is spelled right and starts within 2 frames of the spoken word.
- No title is cut off at the edge. No text covers the face.
- No single stray frame at a cut.
- Loudness is -14 LUFS and the true peak is under -1 dB.</code></pre>

</details>

<h2 id="silver-screen" style="scroll-margin-top:90px">Silver Screen</h2>

A style for motivation and stories. It needs FFmpeg, word times (Whisper), a background remover, and free stock clips.

<a href="/assets/style-files/silver-screen.md" download>Download silver-screen.md</a>

<details>
<summary>Read or copy the full file</summary>

<pre style="white-space:pre-wrap"><code># Style: Silver Screen

For motivation, stories and strong opinions.
Needs: FFmpeg, word times (Whisper), a background remover, and free stock clips.

## Prompt

Edit raw.mp4 in the Silver Screen style. Read this whole file first.
1. Pick 12 to 15 seconds with a clear contrast, for example fear and regret.
2. Find the one key word in each sentence. For each key word, find a free stock clip that shows the same idea. Use stock with a license that allows it, not scenes from films.
3. Show me a table with time, words, clip and key word. Wait for my yes.
4. Build it, check it against the rules, fix it, then show me the video.

## Rules

- Format: 1920x1080, 30 fps. 14 shots in 14 seconds. More than half are film shots.
- Film shots: wide picture (2.39 to 1), with black bars of 13 percent at the top and at the bottom. Speaker shots fill the frame.
- One look on every clip: color at 35 to 75 percent, teal shadows, amber light, soft glow, film grain.
- The action lands on the word. If he says fail, the fall happens on that word. Move the clip until it fits.
- Small words: a bold sans font, 8 to 14 percent of the screen height. They settle in 4 frames.
- Key word: Cormorant Garamond Italic, 34 to 52 percent of the screen height (font size). It comes out of a blur in 6 frames, then grows very slowly.
- One key word for each shot. Never two.
- One break in the middle: the speaker cut out on flat red #9E0E16, with off white #F5F1EA text.
- Moves between parts: a white panel crosses the screen in 9 frames. Use it two times, not more.
- Music: slow and dark. It drops one time, on the first word of the contrast, and gets about 3 dB quieter while the voice speaks.
- Sound: a low hit on each key word, and a real impact sound on the real impact.

## Check before you show me

- Mute the video. Each clip must still say the same thing as its sentence.
- The person in the clip is fully in the frame when the action happens.
- No letter is hidden behind the head so that the word cannot be read.
- A black shape of a person must look like a person. Look at it alone.
- Loudness is -14 LUFS and the true peak is under -1 dB.</code></pre>

</details>

<h2 id="cutout" style="scroll-margin-top:90px">Cutout</h2>

A style for a talk with two to four ideas. It needs FFmpeg, word times (Whisper), a background remover, and a browser to draw the frames.

<a href="/assets/style-files/cutout.md" download>Download cutout.md</a>

<details>
<summary>Read or copy the full file</summary>

<pre style="white-space:pre-wrap"><code># Style: Cutout

For a talk with two to four ideas that you want people to remember.
Needs: FFmpeg, word times (Whisper), a background remover, and a browser to draw the frames.

## Prompt

Edit raw.mp4 in the Cutout style. Read this whole file first.
1. Pick 14 to 16 seconds with two to four ideas that can be compared.
2. Give each idea one background color and one shape. Keep them until the end.
3. Show me a table with time, words, poster color, text and how the text comes in. Wait for my yes.
4. Build it, check it against the rules, fix it, then show me the video.

## Rules

- Format: 1920x1080, 30 fps. One poster for each idea, 7 to 9 posters in 16 seconds.
- Colors: paper #DDD3C0, card #F6F1E6, red #C8261C, blue #1F47DA, black #121212. No other colors.
- Speaker: background removed, with a soft paper shadow. Clean the hands first, frame by frame.
- Key words: letters that look cut with scissors, 20 to 36 percent of the screen height, up to 95 percent of the width.
- Other words: Helvetica Neue Bold, 9 to 12 percent of the screen height (font size).
- Depth: some words go behind the head, some in front of the body, and one goes around the body like a belt.
- The shape shows the meaning. SHORT is squeezed between two blocks. LONG is stretched across the screen.
- Motion: fast start, soft end, small overshoot, 0.3 to 0.4 seconds. The letters start 1 to 2 frames after each other.
- Each poster changes with an object: a panel, a paper rip, strips, or a full color wipe. No fades.
- Music: a boom bap beat at about 110 beats a minute. The drop lands on the first idea.
- Last frame: all ideas in rows, each with its color, for at least 1.3 seconds.

## Check before you show me

- With no sound, a person can still explain the ideas from the last frame.
- No finger is cut flat, and no part of the room shows between the arms.
- No text over the mouth or the eyes.
- No empty frame between two posters.
- Loudness is -14 LUFS and the true peak is under -1 dB.</code></pre>

</details>

<h2 id="ink" style="scroll-margin-top:90px">Ink</h2>

A style for videos with no camera. It needs FFmpeg, word times (Whisper), and a browser to draw the frames with code.

<a href="/assets/style-files/ink.md" download>Download ink.md</a>

<details>
<summary>Read or copy the full file</summary>

<pre style="white-space:pre-wrap"><code># Style: Ink

For videos with no camera. You need only a voice.
Needs: FFmpeg, word times (Whisper), and a browser to draw the frames with code.

## Prompt

Make a video for voice.wav in the Ink style. Read this whole file first.
1. Find the two forces in the text, for example fear and regret. Turn each one into a creature with one color.
2. Tell the text as one story in one world: who enters, who grows, who wins.
3. Show me a storyboard with time, words, picture and camera move. Wait for my yes.
4. Draw everything with code. Use no stock clips and no image generator. Check it against the rules, fix it, then show me the video.

## Rules

- Format: 1920x1080, 30 fps, about 15 seconds.
- Colors: paper #E5DFD0, black ink, orange #E43C0F for the first force, blue #0B25A5 for the second. A color never changes its meaning.
- Ink look: dark wet edges, thin in the middle, paper grain, soft bleed into the paper.
- People are small and black. The forces are big. Size shows who is stronger.
- Camera: one long move through one world. It flies, zooms and pulls back. Use one hard cut, not more.
- The camera shakes only when something lands, for less than half a second.
- One surprise: change the full look for about 1 second (here a heat camera), on the strongest word.
- Normal words: Work Sans, semi bold, black. Key words: Cormorant Garamond Italic, in the color of their force.
- Words live in the world. They stand on the ground line and move with the camera.
- Sound: each thing has its own sound, for example a drop, a door, steps and a wave. Slow, dark music under it.

## Check before you show me

- Pause on any frame. It must be clear who is who.
- No word is cut off at the edge while the camera moves.
- Every word can be read at phone size.
- No flash when a new shape appears.
- Loudness is -14 LUFS and the true peak is under -1 dB.</code></pre>

</details>

<h2 id="grid" style="scroll-margin-top:90px">Grid</h2>

A style for travel and vlogs. It needs FFmpeg, Librosa for the beat, 5 to 8 clips, and one song that you are allowed to use.

<a href="/assets/style-files/grid.md" download>Download grid.md</a>

<details>
<summary>Read or copy the full file</summary>

<pre style="white-space:pre-wrap"><code># Style: Grid

For travel, vlogs, events and any set of beautiful clips.
Needs: FFmpeg, Librosa for the beat, 5 to 8 clips, and one song that you are allowed to use.

## Prompt

Make an opener from the clips in this folder in the Grid style. Read this whole file first.
1. Find the beat of the song and the start of the first full bar.
2. Pick 5 to 8 clips. Change between wide places and close people. Put the biggest view last.
3. Write one short sentence that goes over all clips, with one piece for each clip.
4. Show me a table with beat, clip, words and direction of the squares. Wait for my yes.
5. Build it, check it against the rules, fix it, then show me the video.

## Rules

- Format: 1920x1080, 30 fps, 14 seconds, 7 clips.
- Beat: at 120 beats a minute, one beat is 15 frames and one bar is 60 frames. Each new clip starts on a beat.
- Squares: 216 pixels wide, which is 20 percent of the screen height. A fine grid is half of that.
- Opening: thin grid lines come first. Then small groups of squares open on each half beat, and the rest open together on the bar.
- Each square opens in 11 frames. The picture inside starts a little too big and settles in 24 frames.
- Faces open first. A square never shows only skin.
- Every clip has a slow push in or out of 3 to 5 percent. Nothing stands still.
- Small words: a bold sans font, 7 percent of the screen height. Key words: Instrument Serif Italic, 20 to 24 percent (font size).
- Last word: 44 percent of the screen height (font size), on the biggest view.
- Text is warm white #FFFBF4 with a soft shadow. It stays on top of the squares.
- Sound: one soft tick for each group of squares, a soft whoosh for each big move, and real air under it (wind, birds, road).

## Check before you show me

- Each group of squares lands within 1 frame of its half beat.
- No word is cut by the squares.
- No repeated or missing frames in slow or fast clips.
- Names and number plates cannot be read.
- Loudness is -14 LUFS and the true peak is under -1 dB.</code></pre>

</details>

<h2 id="knockout" style="scroll-margin-top:90px">Knockout</h2>

A style for sport and training. It needs FFmpeg, Librosa for the beat, a background remover, 8 to 11 clips, and one song with a strong drop that you are allowed to use.

<a href="/assets/style-files/knockout.md" download>Download knockout.md</a>

<details>
<summary>Read or copy the full file</summary>

<pre style="white-space:pre-wrap"><code># Style: Knockout

For sport, training and anything with hits.
Needs: FFmpeg, Librosa for the beat, a background remover, 8 to 11 clips, and one song with a strong drop that you are allowed to use.

## Prompt

Make a fight edit from the clips in this folder in the Knockout style. Read this whole file first.
1. Find the beat and the drop of the song. Put the drop at 5 seconds.
2. In each clip, find the exact frame where the hit lands.
3. Write one line of 5 to 8 words for the part before the drop, and one single word for the drop.
4. Show me a table with frame, clip, hit, word and sound. Wait for my yes.
5. Build it, check it against the rules, fix it, then show me the video.

## Rules

- Format: 1920x1080, 30 fps, about 15 seconds, 11 clips.
- Beat: at 150 beats a minute, one beat is 12 frames. Every new shot starts on a beat or exactly halfway between two beats.
- Before the drop: black and white, wide picture with black bars, slow clips, one red word for each hit.
- Then cut the picture and the sound for about 0.2 seconds, right before the drop.
- Drop: the first frame is almost white. The word fills 56 percent of the screen height and 94 percent of the width, behind the fighter.
- Font: Anton. Red: #E60E12. Words before the drop are 36 to 40 percent of the screen height.
- After the drop: teal color with warm skin. Each shot is 6 to 24 frames long.
- Each hit lands on the beat, with 3 frames of zoom blur and color split, and a shake that is gone after 12 frames.
- Use the real frames around each hit. Do not let a tool invent frames when an arm moves fast.
- One time, on the loudest hit: 2 frames with inverted colors.
- Sound for each hit: a punch, a heavy low hit, and a whoosh that starts just before it. The music gets 3 to 4 dB quieter for 0.14 seconds.
- End: freeze the last hit, sink the music under water, one more hit, then black.

## Check before you show me

- Look at every frame around each hit. An arm must never break into blocks.
- The picture of the hit and the sound of the hit are on the same frame.
- The big word can still be read with the fighter in front of it.
- Logos on gloves and walls cannot be read.
- Loudness is -14 LUFS and the true peak is under -1 dB.</code></pre>

</details>

## Good to know

- The numbers are from one edit of each style. Change them when your clip is longer or your song has a different speed.
- Fonts: Anton, Cormorant Garamond, Instrument Serif and Work Sans are on Google Fonts. Claude can use a similar font if you do not have one.
- Use only clips, voices and music that you are allowed to use.
- At the end of an edit, tell Claude to add your notes to the style file. The next video starts from there.
- Opus 5.6 needs a paid Claude plan. The other tools are free.
