---
title: "How to Edit Videos with Claude Code: Every Message to Copy (Beginner Guide)"
date: "2026-12-31"
excerpt: "Every message from the video, in order: test your setup, install the video editor in Claude, and edit your first practice clip. You do not need to know how to edit or code."
thumbnail: "assets/images/blog-thumbnails/how-to-edit-videos-with-claude-code-beginner-guide.jpg"
youtubeId: "H4ge7O8BGNs"
tags:
  - Claude Code
  - Claude Skills
  - AI Video Editing
  - Beginner Guide
  - Prompts
guide: true
---

This page has every message from my video, in order. You copy them into Claude, and Claude edits a raw practice clip into a finished Short. It picks the best takes, cuts the silences, changes the background, and adds the captions, the graphics and the sounds.

You do not need to know how to edit or how to write code, and you never open the terminal.

![A raw green screen clip on the left and the finished Short after Claude edited it on the right](/assets/images/blog/claude-code-edit-beginner-before-after.jpg)

## What you need

- A Mac with 5 GB of free space.
- A paid Claude plan. Pro is $20 a month. The Claude free plan does not include Claude Code.
- A phone to record with, for your own video later.

## Get the two files

You need `short-form-editor.zip` (the editor) and `practice-clip.zip` (my raw clip). Both are in the classroom of my [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about), in the course **Your First AI-Edited Short**, lessons 3 and 4.

## Step 1: Open Claude the right way

A normal Claude chat is not linked to your computer. Code is the part of the Claude app that works inside a folder on your computer.

1. Go to [claude.com/download](https://claude.com/download). Install the app, open it and sign in.
2. At the top of the sidebar, click **Code**. It is the icon with two small arrows and a slash.
3. Look under the message box. One button must say **Local**. If it says **Cloud**, click it and pick **Local**.
4. Click the button to the left of it, then **Open a folder**. Go to **Downloads**, click **New Folder**, and call it `My First Short`. Click **Create**, then **Open**. When Claude asks, click **Trust workspace**. If your Mac asks for access to the folder, click **Allow**.
5. Click the plus button, then **Permission mode**, and pick **Manual**. Now Claude asks you before it changes a file or runs most commands.

Test it with this message:

> Which folder are you in and which files do you see?

If Claude says **My First Short**, your setup works.

## Step 2: Install the editor

The editor is a skill. A skill is a folder with instructions that Claude reads to learn how to do a job.

1. Download `short-form-editor.zip` and leave it in your Downloads folder. You do not have to open it.
2. In Claude, check that you are in **Code** and that the folder is **My First Short**.
3. Paste this message and press return:

> Install the skill in my Downloads folder called short-form-editor.zip. Follow the INSTALL.md inside it and tell me when the check says READY.

Claude asks you before most steps. Press **Allow once** or **Always allow**. The install takes 5 to 15 minutes. Leave the window open and keep the computer awake.

**If you do not see READY**

| What you see | What to do |
|---|---|
| You pasted the message in the normal chat | Go to **Code** and paste it there |
| Claude says NOT READY | Type: `Fix it and run the check again` |
| The download stopped | Type: `Run the installer again` |

## Step 3: Edit the practice clip

1. Download `practice-clip.zip` and open it. The folder has a video, a script and pictures.
2. Move these three things into **Downloads**, **My First Short**.
3. In Claude, check that you are in **Code** and that the folder is **My First Short**.
4. Click the plus button, then **Permission mode**, and change **Manual** to **Auto**. An edit has more than 20 steps, and now you do not press allow for each one. If you cannot pick Auto, stay in Manual and press allow.
5. Paste this message and press return:

> Use the short-form-editor skill to edit practice-clip.mp4 into a Short. My script is script.md and my pictures are in the pictures folder. There is no link. Use the Card style with captions and sound effects, no music, and replace the green screen with the midnight background. Show me the preview options and wait for my pick.

Claude stops and shows you three looks: cream, dark and white. Type the one that you like:

> Option 1

The full edit takes about 10 to 20 minutes. Keep the computer awake and leave Claude open.

When it is done, open **My First Short**, then the folder that ends with **edit**. The video with **final** in the name is your Short. Your graphics can look different from mine, because Claude makes them new each time.

**If Claude shows an error**, type this:

> Fix this and continue

**If Claude does not find the skill**, close the Claude app, open it again and paste the message again.

## If you are still stuck

Post it in **Get Unstuck** in my [Skool community](https://www.skool.com/ai-academy-with-robby-6849/about). I answer every post within 24 hours.
