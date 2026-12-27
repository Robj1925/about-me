# Style: Knockout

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
- Loudness is -14 LUFS and the true peak is under -1 dB.
