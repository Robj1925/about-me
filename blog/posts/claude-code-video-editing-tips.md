---
title: "20 Claude Code Video Editing Tips From 100+ Edited Videos"
date: "2026-12-15"
excerpt: "20 more tips from editing over 100 videos with Claude Code: references, cuts, previews, captions, audio, checks and the habits that make every edit better than the last."
thumbnail: "assets/images/blog-thumbnails/claude-code-video-editing-tips.jpg"
tags:
  - Claude Code
  - AI Video Editing
  - Video Editing Tips
  - Content Creation
guide: true
---

This page has the 20 extra tips from my video "I Edited 100+ Videos With Claude Code: Top 3 Tips".

Get the Claude Code skills that edit my videos in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## The 3 tips from the video

1. Give Claude a reference video of the effect you want, instead of describing it in words.
2. Cut every silence longer than 0.1 seconds, or use L cuts.
3. Make a quick preview before the full render.

Here are 20 more. Each one is a rule I added to my own editing setup after something went wrong.

## Effects and references

**1. Make Claude study the reference frame by frame.** Ask Claude to pull the frames of the reference clip with ffmpeg and describe what changes in each one. Then ask it to build the effect. It copies timing much better when it has looked at every frame.

**2. Give feedback with timestamps.** "It looks off" gives Claude nothing to work with. "At 0:04 the caption covers my face" does. Claude cannot see what you see, so tell it exactly where.

**3. Ask for a contact sheet.** A contact sheet is one image with a grid of frames from the edit. You can check a whole video in a few seconds, and Claude can read it too.

**4. Keep a library of effects you like.** When Claude gets an effect right, save the code as a named effect. The next video can reuse it in one line, instead of rebuilding it from a reference.

## Cuts and timing

**5. Cut against your script.** Transcribe the recording with word timestamps, then have Claude compare it with the script. It can then remove false starts, repeated takes and lines you did not mean to keep.

**6. Overlap your joins.** Start the next clip's audio a few hundredths of a second before its picture. I use 0.04 seconds. The cut then sounds like one continuous take.

**7. Watch for variable frame rate.** Many screen and phone recorders save variable frame rate video. If Claude forces it to a fixed 30 fps, frames get dropped or repeated. Ask Claude to map the source frames one to one.

**8. Open on a still.** For Shorts, I start with a half second still of the thumbnail before the video plays. The first frame then looks like the thumbnail, and the viewer is not lost.

## Previews and renders

**9. Use a new file name for every preview.** Video players often keep the old file open, so you watch the old version and think the fix did not work. A new name for each preview stops that.

**10. Preview only the part that changed.** If you changed one effect, render the 10 seconds around it, not the whole video.

**11. Render on your internal drive, then move the file.** Renders are faster on the internal disk. Move the finished file to your external drive after.

**12. Delete temp files after every edit.** Frames, test renders and previews can use many gigabytes. Have Claude clean them up when the final is done.

## Captions and audio

**13. Burn captions last.** If captions go on before the graphics, the graphics cover them, or the captions cover the graphics. Put captions on after everything else is placed.

**14. Check captions against the script.** Transcription gets names and tool names wrong. Have Claude compare the caption words with your script before it burns them in.

**15. Set the music level by ear, not by a default.** My first default put the music so low that nobody could hear it. Test a short clip, listen, then save the level that works.

**16. Check where each sound effect lands.** An ffmpeg filter that is set wrong can play every sound effect at second 0. Have Claude measure the position of the sound in the final, not only in the plan.

## Checks before you post

**17. Run a stray frame check.** Have Claude step through the final frame by frame to find single wrong frames, such as a flash of the wrong clip at a cut. You will not see them at normal speed, but viewers sometimes do.

**18. Scan screen recordings for private information.** Have Claude read the text in every frame that changes. On one of my videos, this check found a password popup that showed my email for a fraction of a second.

**19. Make one recording with two endings.** Say the YouTube ending and the TikTok and Instagram ending in the same take. Claude cuts two finals from one edit, so each platform gets the call to action that works there.

## The habit that matters most

**20. Turn every fix into a rule.** When Claude makes a mistake and you fix it, ask Claude to save the fix as a rule in its skill or its instructions file. Every tip on this page started that way. This is why my 100th edit took much less work than my 10th.

## Watch out

- Claude Code needs a paid Claude plan.
- These tips come from my own setup: Claude Code with ffmpeg on a Mac. Your tools and results can be different.
