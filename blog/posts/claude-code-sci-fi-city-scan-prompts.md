---
title: "Claude Code Sci-Fi City Scan: Every Message and Prompt"
date: "2026-12-28"
excerpt: "All six messages I sent to Claude Code to build a sci-fi scan of New York in three.js, plus the photo prompts, the free data sources and one prompt for your own city."
thumbnail: "assets/images/blog-thumbnails/claude-code-sci-fi-city-scan-prompts.jpg"
tags:
  - Claude Code
  - Three.js
  - AI Video
  - Open Data
  - Prompts
youtubeId: "A9Cs1r8yZwo"
guide: true
---

This page has every message and prompt from my video. Claude Code built a sci-fi scan of New York City from free public data, and I sent it six messages.

Make videos like this with AI in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![The scan in the film: an orange ball of light grows around the Empire State Building in a dark wireframe Manhattan](/assets/images/blog/claude-city-scan-film.jpg)

## Build your own city: one prompt

My six messages worked because Claude first wrote a plan in a handoff file. I put that plan in one prompt, so you can start with your own city. Change the words in square brackets.

<pre style="white-space:pre-wrap"><code>Build a 45 second sci-fi film that scans [CITY] in 3D. Use three.js, and render it to a 1920x1080 video at 30 frames per second.

DATA
- Find free public data for this city: building outlines with heights, ground height, streets, train or subway tracks, and station floor plans. Check the open data website of the city first, then OpenStreetMap.
- Read the license of each source and write it in SOURCES.md. Show the OpenStreetMap credit on screen when the map is visible.

MODEL
- Turn everything into meters. Use one zero point: [FAMOUS PLACE]. Check the position of three landmarks before you continue.
- Make each building from its outline and its real height. Do one district first, then the whole city.
- Build the things that are missing in the data by hand: [LANDMARKS].

LOOK
- Almost black background, thin white lines, one accent color: orange.
- Never show everything at once. First the tracks, then the streets, then the buildings, then the people and the cars.
- The scan is a ball of light that grows from one 3D point. It lights each surface that it touches, so it climbs the walls.
- New areas start as broken dots and turn into clean lines.
- Photo flash: give me one clean frame of the 3D city. I will turn it into a photo. Then project the photo back on the city from the same camera, for three frames.

FILM
- An agent looks for one person. It checks five places, clears four, and finds a match in the last one. Give it short radio lines.
- The music runs at 126 beats per minute, so one beat is about 14 frames. Start every shot on a beat or a half beat.
- When the camera goes underground, make the music sound muffled. Under each voice line, make the music 8 dB quieter. The final mix is at -14 LUFS.

WORK ORDER
1. Make a 10 second look test and wait for my yes.
2. Build the full film.
3. Look at your own frames, list the mistakes, and fix them before you show me the film.</code></pre>

You need [Claude Code](https://claude.com/claude-code). [Google Flow](https://flow.google.com) (for the photos) and [ElevenLabs](https://elevenlabs.io/) (for the radio voice) are optional.

## My six messages

These are my real messages. I only shortened a file path, corrected two typos and hid one name, because the name is the ending of the film.

### Message 1: the idea

I had a reference video with a style that I like, and I gave it to Claude first. Then I sent this:

> All right, for the sci-fi idea, I want you to go ahead and copy the script as closely as possible. You can take a look at the video frame by frame, the pacing, the sound effects, the edits, the transitions, how long each cut takes, what kind of cut, all of that good stuff, the assets that's being used, and gather all of that you need for the video. The only thing I should have to do is record the script that you give me and then give that raw talking head footage to you, and you should record and edit the video fully. Do you understand what I want you to do? Let me know if you have any questions or any clarification.

Claude studied the reference and wrote everything down in one file, `HANDOFF.md`: the shots, the timing, the plan and the open questions.

### Message 2: a clean start

I opened a new session, so the conversation was empty again:

> Read HANDOFF.md in full, then continue this video from section 8. Do not download or study again what section 3 and 4 already have. Ask me the open questions in section 7 first.

Claude asked three questions. My answers were: New York, my face at key moments plus a small bubble, and ElevenLabs for the voice. Then it made a look test of 11 seconds.

### Message 3: eight words

> approved, go ahead and build the full film.

Claude wrote about 70,000 characters of code for the first full film.

### Message 4: a new face

The film ends with a face made of dots. In version one, it was my face.

> i like it but instead of me i want you to use Alex Hormozis face. Also, what is the deliverable?

### Message 5: a worse idea

> You know what? Instead of using Alex, I want you to use [watch the end of the film].

### Message 6: the last word

Claude gave me a list of reasons not to do it. I sent this:

> I'll keep this version. Go ahead and build the lesson scenes and the script with [that] version. I'm doing it in the name of comedy.

From the first download to the first finished film, it took about 40 minutes.

## The free data

![The system on one screen: one chat, Claude Code, three data sources and three tools](/assets/images/blog/claude-city-scan-system.jpg)

| What | Source | Credit |
|---|---|---|
| Building outlines and heights | [NYC Open Data, building footprints](https://data.cityofnewyork.us/d/5zhs-2jue) | Not required |
| Ground height | [USGS 3D Elevation Program](https://www.usgs.gov/3d-elevation-program) | USGS asks for it |
| Streets, subway tracks, insides of the stations | [OpenStreetMap](https://www.openstreetmap.org/copyright) | **Required, on the screen** |

The scan has 67,562 buildings. The 120,000 people are simulated dots, not real people.

**For another city:** search for the city name plus "open data building footprints". If the city has no height data, OpenStreetMap has heights for some buildings.

## How the parts fit

The city measures buildings in feet, the ground is in meters, and the map is in degrees. Claude turned everything into meters and used the middle of Times Square as the zero point.

![Buildings, ground and streets on one zero point in Times Square](/assets/images/blog/claude-city-scan-zero-point.jpg)

## The photo flash prompts

Claude made one clean frame of the 3D city for each shot. I used [Google Flow](https://flow.google.com) with **Nano Banana 3**, 16:9, 1K and 4 pictures for each prompt. The film uses 6 of the 24 pictures.

![One half of the picture is the 3D frame, the other half is the Google Flow photo, with every building in the same place](/assets/images/blog/claude-city-scan-photo-flash.jpg)

Attach your 3D frame and send this. This is the prompt for Fifth Avenue:

<pre style="white-space:pre-wrap"><code>Turn this 3D wireframe render into a real photograph. Keep the exact same camera position, lens, perspective and framing. Every building edge, roof line, street edge, crosswalk and column must stay at exactly the same place in the picture as in the render, so that the photo can be laid over the render. New York City, Midtown Manhattan, looking south along Fifth Avenue between stone and glass office towers, a clear winter day at 4:44 pm just before sunset, low warm sunlight on the upper walls, blue shadow in the street, yellow taxis and small crowds on the avenue where the bright dots are. Natural photo look, sharp from front to back, no motion blur, no text overlays, no readable signs, no brand names, no logos, no wireframe lines, no glowing dots.</code></pre>

For the other shots, keep the start and the end, and change only the middle part:

**Grand Central**

<pre style="white-space:pre-wrap"><code>New York City from the air, Midtown Manhattan around Grand Central Terminal, looking south at winter dusk, thousands of lit office windows, light traffic in the streets, dark blue sky with a thin orange line at the horizon. Remove the blue and orange lines on the ground, they are only a diagram.</code></pre>

**Washington Square**

<pre style="white-space:pre-wrap"><code>New York City, Washington Square Park, the white marble triumphal arch stands in the middle exactly where the dark arch shape is, low brick and stone buildings behind it, a wide stone plaza in front with a few people, winter dusk, the arch is lit warm from below, deep blue sky.</code></pre>

**Times Square, from the street**

<pre style="white-space:pre-wrap"><code>New York City, Times Square seen from street level at winter dusk, wet asphalt, dense crowds on the sidewalks where the bright dots are, large bright advertising screens on the buildings that show only abstract colour shapes, the narrow tower in the middle has stacked screens on its front at the same places as in the render.</code></pre>

**Times Square, from above**

<pre style="white-space:pre-wrap"><code>New York City, Times Square seen from about 60 metres above the street, looking down along the two avenues at winter dusk, crowds and yellow taxis, bright screens on the walls that show only abstract colour shapes, light on wet asphalt.</code></pre>

**Subway platform**

<pre style="white-space:pre-wrap"><code>An old New York subway platform with nobody else on it, white tiled walls, steel columns, low ceiling with fluorescent lights, yellow warning strips along both platform edges. The figure made of dots becomes one man in a plain dark jacket seen from the front, who holds a phone with both hands at his chest and looks down at it. The signs are plain black without text.</code></pre>

Then Claude projects each photo back on the city from the same camera. It stays for three frames, a tenth of a second.

## The radio lines

The agent voice is ElevenLabs, model Multilingual v2, with stability at 75% and similarity at 80%. Claude wrote the lines:

<pre style="white-space:pre-wrap"><code>Building Manhattan from open data.
Start the scan.
Empire State. Going down to the street.
Climbing. Counting people.
Too many people. Not here.
Next district. Grand Central.
Going underground.
Platforms clear.
Washington Square.
Not under the arch.
Brooklyn Bridge. Nothing.
Last one. Times Square.
Full sweep.
Match found. It is underground.
Going down to the platform.
There you are, human.
Still typing requests.</code></pre>

There is one more line, but it has the name in it.

## The numbers

| Part | Number |
|---|---|
| Music | 126 beats per minute, 1 beat is about 14 frames |
| First four shots after the logo | 9, 9.5, 12.5 and 6 beats |
| Photo flash | 3 frames |
| Music under the voice | 8 dB quieter |
| Final loudness | -14 LUFS |

## Three mistakes that Claude found

Claude looked at its own frames and corrected these before I saw the film:

- The big screens in Times Square were on the wrong building.
- A subway sign was backwards.
- The camera flew outside the wall of the station.

That is why the last line of the prompt at the top asks Claude to check its own frames. Keep that line in your version.
