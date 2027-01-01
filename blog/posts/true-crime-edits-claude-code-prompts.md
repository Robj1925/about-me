---
title: "How to Make True Crime Edits with Claude Code: Every Prompt"
date: "2027-01-01"
excerpt: "Every prompt from my Alcatraz true crime edit: the facts, 13 pictures, the message that builds the moving desk, drawing and map scale, and the sound. Change the case and make your own."
thumbnail: "assets/images/blog-thumbnails/true-crime-edits-claude-code-prompts.jpg"
tags:
  - Claude Code
  - AI Video
  - Video Editing
  - Three.js
  - Prompts
youtubeId: "Ab9bgtY6aeU"
guide: true
---

This is the guide for my Alcatraz video. It is an 8 second true crime edit with three moving pictures: a detective desk, a drawing that opens up, and a real distance with a scale.

I did not use a video editor. An image tool makes the still pictures. Claude Code writes the code that moves the camera, the light, the strings, the stamp and the labels.

Make videos like this with AI in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

![The detective desk: four photos, red strings to Alcatraz on a map, and the stamp NEVER FOUND](/assets/images/blog/true-crime-edit-desk.jpg)

## What you need

| Tool | Why |
|---|---|
| [Claude Code](https://claude.com/claude-code) | It finds the facts, writes the scenes and renders the video |
| [Google Flow](https://flow.google.com), or another image tool | It makes the 13 still pictures. I used the model Nano Banana 3 |
| Google Chrome | It draws each frame in the background |
| ffmpeg | It makes the video file. Mac: `brew install ffmpeg`. Others: [ffmpeg.org](https://ffmpeg.org/download.html) |
| Sound effects | I used free CC0 sounds. [sfx-kit](https://github.com/wyzowl/sfx-kit) has booms, whooshes, paper and impacts |

Make one empty folder for the video and open Claude Code in it.

## Step 1: get the facts

A true crime edit works when the details are real. Start with the facts, not with the pictures. Change the words in square brackets.

<pre style="white-space:pre-wrap"><code>I want to make an 8 second true crime edit about [CASE AND YEAR]. Do not build anything yet. First write FACTS.md with:

- the date and the place, with coordinates
- four objects or places that can be photos on a detective desk
- one building, ship or vehicle that I can show as a technical drawing that opens up, with three parts to label
- one real distance, height or depth for the last scene, with two points that I can mark on it
- two or three words for a red stamp that are true today

Use official pages first (court, police, museum, government), then Wikipedia. Give a link for each fact. If two sources do not agree, tell me. Do not show a victim.</code></pre>

This is how one case fills the three scenes:

| Scene | What it needs | My Alcatraz video |
|---|---|---|
| 1. Desk | Four photos, one map, one stamp | Dummy head, hole in the cell wall, the island, the raincoat raft. Stamp: NEVER FOUND |
| 2. Drawing | One thing that opens up, three labels | The cell house. Labels: cell 138, utility corridor, roof vent |
| 3. Scale | One real number, two marks | 1.7 miles of water to Angel Island. Marks: the raft, and the place of the paddle |

## Step 2: make the pictures

![Twelve of the still pictures: desk, folder, evidence photos, stamp, drawings and the two water scenes](/assets/images/blog/true-crime-edit-pictures.jpg)

Three rules save a lot of time:

1. **No text in the pictures.** Claude adds every label with code later, so the spelling is always right.
2. **Make four versions of each picture and keep one.** Use 16:9 for everything except the background, which is 9:16.
3. **Make the open drawing from the closed drawing.** Attach the first drawing to the second prompt. Then both have the same size and position, and one can change into the other.

Put the pictures in a folder with the name `img`. These are my exact prompts.

### The desk

**table.jpg**

<pre style="white-space:pre-wrap"><code>Ultra realistic overhead photo, camera exactly straight down, of a very dark old walnut detective desk in 1962. The whole middle of the desk is completely empty dark wood. Far left edge: one old brass magnifying glass with a dark wooden handle, two paper clips, a short yellow pencil. Far right edge: one black metal 1960s flashlight standing parallel to the edge, a black fountain pen, two old folded paper sheets in the corner. One soft warm shaft of light falls from the top centre, the corners are dark. Moody film noir light, sharp detail. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**folder.jpg**

<pre style="white-space:pre-wrap"><code>Ultra realistic overhead photo, camera exactly straight down, of one open empty manila case folder from the 1960s, lying completely flat, two halves with a vertical fold in the exact centre, a folder tab at the top right of the centre with an empty cream paper label on it. Worn corners, light scratches, warm brown kraft paper. Nothing on the folder. The folder fills 90 percent of the picture width. Background is pure solid black. Even soft light, no strong shadows. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**stamp.jpg**

<pre style="white-space:pre-wrap"><code>Ultra realistic photo from directly above of one old wooden rubber stamp with a round dark turned wood handle on a rectangular wooden block, the block is wider than high, isolated in the exact centre on a pure solid white background, soft light. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**photo1.jpg, the dummy head**

<pre style="white-space:pre-wrap"><code>Authentic looking black and white police evidence photograph from 1962, slightly grainy, hard flash light: a handmade dummy head made of painted papier mache with real dark hair glued on, closed eyes, rough cracked surface, clearly a fake head and not a person, lying on a white pillow under a grey prison blanket in a narrow prison bed, concrete wall behind. Eerie. The head is in the centre of the picture. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**photo2.jpg, the hole in the wall**

<pre style="white-space:pre-wrap"><code>Authentic looking black and white police evidence photograph from 1962, hard flash: the back wall of a small prison cell at Alcatraz, a small sink and a toilet, and under the sink a rough hole broken through the concrete wall where the air vent was, about as wide as a man's shoulders, dark inside, crumbled concrete pieces and a metal spoon on the floor. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**photo3.jpg, the island**

<pre style="white-space:pre-wrap"><code>Authentic looking black and white photograph from 1962, grainy, night: Alcatraz Island seen from the water, the long prison cell house on top of the rock, one tall lighthouse next to it with a bright beam through the fog, dark water in front with reflections. High contrast, dramatic. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**photo4.jpg, the raft**

<pre style="white-space:pre-wrap"><code>Authentic looking black and white police evidence photograph from 1962, hard flash: a homemade inflatable raft and a life vest sewn together from many old rubber raincoats, patched seams, lying on a concrete floor next to a simple handmade wooden paddle, overhead angle. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

### The drawing

**popup.jpg**

<pre style="white-space:pre-wrap"><code>Ultra realistic photo with a hand painted illustration coming to life: a large open blank sheet of old cream drawing paper lies on a dark wooden desk, a soft bright window with curtains far behind. Out of the paper rises a small three dimensional ink and watercolour painting of Alcatraz Island: steep rocks, the long white prison cell house on top and one tall white lighthouse in the exact centre, seen from the front and a little from below, standing tall, as if it grows out of the page. Around the rocks, dark blue ink waves with white foam are painted on the paper, the waves end in rough brush strokes and the rest of the paper is empty. A brass drafting compass and a pencil lie at the right edge. Shallow depth of field, warm light, film look. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**colour.jpg**

<pre style="white-space:pre-wrap"><code>Overhead view, exactly straight down, of a hand made technical drawing on old cream graph paper with a thin grey grid, a vertical fold in the centre, held with yellow tape in all four corners on a dark brown wooden board that is visible as a thin frame at all edges. The drawing: an exact side elevation of the Alcatraz prison cell house, one very long three storey pale concrete building with a row of tall narrow barred windows and a flat roof with a few small roof vents, a slim white lighthouse tower at the left end, a tall thin brick smokestack at the right end, and under the building a band of grey and brown rock with a thin waterline. Fine black ink lines filled with soft watercolour: cream walls, slate grey roof, brick red smokestack, brown rock. The building fills 85 percent of the width and sits in the vertical middle, with empty paper above and below. At the bottom edge left of the centre lie a brass drafting compass and a pencil. Same style as an old engineering cutaway book. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**cutaway.jpg** (attach `colour.jpg` to this prompt)

<pre style="white-space:pre-wrap"><code>Edit this exact drawing and keep everything in exactly the same place: same paper, same grid, same tape, same table, same tools, same lighthouse, same smokestack, same rock, same outline and size of the building. Change only the front wall of the long building: it is now open like an engineering cutaway book, so we look inside. Inside are three floors of small prison cells side by side with bars, beds and sinks, and in the exact middle of the building one narrow vertical utility corridor with warm yellow light, full of pipes, goes from the ground floor up to the roof vent. The outer walls stay as thin edges around the open part. The inside has warm light and fine ink detail with watercolour. No text, no letters, no numbers, no labels.</code></pre>

### The water

**near.jpg**

<pre style="white-space:pre-wrap"><code>Dramatic ink and watercolour graphic novel illustration with fine black outlines and painted texture, night: very near view at water level of a homemade grey raft sewn from raincoats with three men in dark prison work clothes seen from behind, they paddle with wooden paddles away from us into the fog. The raft is large on the right side of the picture and cut a little by the bottom edge. Deep teal and blue water with waves, at the far top left a small lighthouse on a black rock sends strong pale cyan light rays through the fog across the top of the picture. Colours: deep teal, cyan light, dark navy, small warm accents. Cinematic, high detail. Faces are not visible. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

**wide.jpg**

<pre style="white-space:pre-wrap"><code>Wide ink and watercolour graphic novel illustration with fine black outlines and painted texture, a cross section of San Francisco Bay at night, seen exactly from the side. The waterline runs straight and level across the whole picture at 42 percent of the height. Far left: the steep rocky Alcatraz Island with the long prison building and one lighthouse with a pale light beam, the rock continues down under water to the bay floor. Far right: the bigger dark green hills of Angel Island, its rock also continues down under water. Between them a very wide open stretch of water with one tiny raft with three tiny men on the surface, a third of the way from the left. Above the water: foggy navy blue night sky with soft cyan moonlight. Under the water: glowing teal and cyan near the surface, getting dark navy to the rocky bay floor at the bottom. Large calm empty areas. Cinematic, high detail. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

### The background (9:16)

**bg.jpg**

<pre style="white-space:pre-wrap"><code>Ultra realistic dark night photograph, vertical. Top half: an empty deep navy blue night sky, completely smooth and quiet, a few very faint stars. Middle: soft dark silhouettes of rolling coastal hills above a calm bay with low blue fog. Bottom third: almost black grass on a hillside with a few tiny out of focus white wildflowers and sea grass, dim moonlight. Very dark, low contrast, cinematic, calm. No buildings, no people, no moon. No text, no letters, no numbers, no labels, no watermark anywhere.</code></pre>

## Step 3: let Claude Code build the video

This is the plan of my video as one message. Change the names, the labels and the numbers to your case.

<pre style="white-space:pre-wrap"><code>Build an 8 second vertical video: 1080x1920, 24 frames per second, 192 frames. No voice. Use FACTS.md and the pictures in the folder img.

HOW TO BUILD IT
- Make one HTML page with a function setFrame(n) for n = 1 to 192. The same n must always give the same picture.
- Use three.js for the scenes. Render the page with headless Chrome at double size, one screenshot per frame, then make the video with ffmpeg.
- Motion blur: for fast frames, draw 24 moments inside half a frame and take the mean of them.
- All text is real text on the page, never inside a picture.

THE PAGE
- bg.jpg fills the page, dark, with a thin light grid on top.
- At the top: a big silver title "TRUE CRIME EDITS" and one line under it.
- Under the title: three cards, 704x396 pixels each, with round corners. The three scenes play at the same time.

CARD 1: THE DESK (real 3D, seen with a moving camera)
- Parts: table.jpg, folder.jpg without its background, a map, four photos with white borders that bend a little, brass pins, red strings that hang a little above the paper, and a stamp.
- Draw the map with code from OpenStreetMap data. The place of the crime is in the centre of the map.
- Frames 1 to 36: the room is dark and one torch lights the desk. The camera starts very near to photo 1 and moves fast along the string to photo 2, then to photo 3, then to the centre of the map. Long shadows from the pins and the strings.
- Frames 46 to 60: the warm light of the room comes on.
- Frames 60 to 118: the camera goes back and up, until it looks straight down on the whole desk.
- Frame 126: the stamp hits the folder. It lifts at frame 131 and leaves the red words "[NEVER FOUND]".
- The label of the folder shows the date: "[JUNE 11, 1962]".

CARD 2: THE DRAWING
- Frames 1 to 12: a slow move to popup.jpg.
- Frames 13 to 44: a new page opens from the middle fold to both sides, and becomes flat. It shows only the pencil lines of colour.jpg. Make the pencil version from colour.jpg with code.
- Frames 49 to 76: the colour runs out from the middle like wet paint.
- Frames 76 to 100: the front wall opens from the middle to both sides with a torn edge, and cutaway.jpg is behind it.
- Frames 92 to 130: three labels type in with thin lines: "[ROOF VENT, AFTER 9:30 PM]" in red, "[UTILITY CORRIDOR]", "[CELL 138]".

CARD 3: THE REAL DISTANCE
- Cut the raft and the men out of near.jpg and fill the water behind them, so the two layers can move at different speeds.
- Frames 1 to 36: slow move back. The raft moves up and down a little.
- Frames 37 to 60: the camera goes up through sea fog, and wide.jpg comes up from below.
- Frames 60 to 100: move back until we see both shores.
- Frames 92 to 120: a scale draws itself from shore to shore: 0, 0.5, 1.0, 1.5, [1.7 MI].
- Frames 128 to 156: labels type in: "[RAINCOAT RAFT, 50+ COATS]", "[PADDLE FOUND, JUNE 14, 1962]", "[ANGEL ISLAND, 1.7 MILES]". Put each mark at its true place on the scale.

WORK ORDER
1. Render 12 test frames and look at them. Correct what is wrong.
2. Show me the test frames and wait for my yes.
3. Render all 192 frames.</code></pre>

![The drawing in four moments: the painted island, the page that opens, the colour that runs out, and the open building with labels](/assets/images/blog/true-crime-edit-drawing.jpg)

![The water scene in four moments: the raft near the camera, the raft from far away, the scale, and the labels](/assets/images/blog/true-crime-edit-water.jpg)

My page renders at about seven frames per second on a Mac mini, so all 192 frames take about 30 seconds. That makes it easy to change small things and look again.

## Step 4: add the sound

The sound is half of this style. Put your sound files in a folder with the name `sfx` and send this:

<pre style="white-space:pre-wrap"><code>Make the sound for the video with the files in the folder sfx and one low, dark music track. No voice. Put the start of each sound on these frames:

- 1: torch switch
- 7, 19 and 31: soft whoosh for each fast camera move
- 14: page turn
- 47: the biggest sound of the video. A deep boom with a low tone, when the room light comes on and the fog comes up. Put a reverse whoosh before it, so it ends on frame 47
- 50 to 70: pencil and brush sounds
- 77: paper slides open
- 92 to 156: very soft ticks for the scale and the labels
- 126: the stamp. A hard wood hit with a low boom

Under everything: soft sea and wind. After frame 75, let the music become quieter, so the stamp is clear. Master the mix to -14 LUFS with a true peak under -1 dB.</code></pre>

## Step 5: check it before you post

<pre style="white-space:pre-wrap"><code>Look at every frame of the finished video on contact sheets, not only at a few. Check these points and correct the mistakes:

- Each date, number and name is the same as in FACTS.md.
- No word is cut at its edge.
- The pencil, colour and open versions of the drawing do not jump.
- There is no flash and no single wrong frame.
- The stamp, the boom and the page turn are on the correct frames.

Then tell me what you corrected.</code></pre>

## Mistakes that I had to correct

- **The fog was a flash.** It went from dark to almost white in a few frames. Tell Claude: "Make the fog darker and let it start a few frames earlier."
- **The date was cut off on the folder.** The letters were wider than the label. Look at small text in a large picture of one frame.
- **The map was too bright.** When the room light came on, the coast was hard to see. Tell Claude: "Make the map paper darker, not the light."
- **The stamp was hard to read.** Less worn ink and a darker red corrected it.
- **The colour went outside the drawing.** Tell Claude: "Keep the colour inside the lines of the building."

## Before you post a true crime edit

- **Say that the pictures are made with AI.** My desk photos look like evidence photos, but they are not. I say this in the description.
- **Give the map credit.** If you use OpenStreetMap, write "© OpenStreetMap contributors" in the description.
- **Be careful with the words on the stamp.** I used "NEVER FOUND" and not "UNSOLVED", because the FBI closed its file in 1979.
- **Show places and objects, not victims.**

## The facts in my video

- On June 11, 1962, Frank Morris and the brothers John and Clarence Anglin left Alcatraz. They put dummy heads in their beds, went through the holes in their cell walls into the utility corridor, and went out through a roof vent. They had a raft made of raincoats. Source: [Federal Bureau of Prisons](https://www.bop.gov/about/history/alcatraz.jsp).
- Cell 138, the 9:30 PM time, the 50 raincoats and the paddle near Angel Island: [Wikipedia, June 1962 Alcatraz escape](https://en.wikipedia.org/wiki/June_1962_Alcatraz_escape).
- 1.7 miles is the shortest way from shore to shore, measured on OpenStreetMap data. Many articles say two miles.
