---
title: "Subvox Setup Guide: The AirPods Silent Typing Prototype Made With Claude Code"
date: "2026-11-28"
excerpt: "Joe Blau used one Claude Code prompt to make subvox, a free Mac app that reads AirPods Pro motion while you mouth words. Here is the setup, what it can do, and the real accuracy."
thumbnail: "assets/images/blog-thumbnails/subvox-airpods-silent-typing-setup-guide.jpg"
tags:
  - Claude Code
  - AI Coding
  - Apple
  - Open Source
  - Free Tools
guide: true
---

This page is the setup guide for subvox, the free AirPods Pro prototype from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo: [github.com/joeblau/subvox](https://github.com/joeblau/subvox)
- Joe Blau's post with the demo video: [x.com/joeblau/status/2116347756138856734](https://x.com/joeblau/status/2116347756138856734)
- Subvocal, the startup it is compared to: [subvocal.company](https://subvocal.company)

## What it is

Subvocal is a startup that raised $1.3M from YC and Afore Capital for glasses. The company says the glasses turn silent mouthing into text at more than 200 words a minute. That number is Subvocal's claim for its own glasses.

Joe Blau then posted: "I recreated subvocal in 9 minutes with one prompt for AirPods Pro 3." In his video, Claude Code shows "Crunched for 9m 6s". The 9 minutes is Claude Code's run time. His prompt included his own notes, and he says it took 15 minutes end to end with the demo.

The result is subvox, a macOS prototype by Joe Blau. It reads the head motion data from AirPods Pro while you mouth a word. It has three screens:

- **Sensors:** live plots of the motion data.
- **Train:** pick a word, hold Space, mouth it, release. Each take is saved as a template. **Evaluate** shows your accuracy against chance.
- **Decode:** mouth a word and it matches the motion against your templates and adds the word to a transcript.

It does not use a language model. The README calls it "a small-vocabulary template recognizer" plus a statistical test that tells you if the signal is real.

The repo is MIT licensed and had 858 stars on GitHub on December 1, 2026.

## What you need

- A Mac with macOS 14 or newer and Xcode.
- AirPods Pro, or another headphone that supports head tracking, connected as the Mac's audio output.
- [Homebrew](https://brew.sh), to install XcodeGen.

## Setup guide

1. Clone the repo:

```bash
git clone https://github.com/joeblau/subvox.git
cd subvox
```

2. Install XcodeGen (once), make the project and open it:

```bash
brew install xcodegen
xcodegen generate
open Subvox.xcodeproj
```

3. In Xcode, press ⌘R to build and run.

4. On first launch, allow **Motion**. The mic and speech prompts only show when you start the mic.

5. Go to **Train**. The README suggests 5 words with 10 takes each. Hold Space, mouth the word, release. Then click **Evaluate** to see if the signal beats chance.

6. Go to **Decode** and mouth your words.

To build from the command line instead:

```bash
xcodebuild -project Subvox.xcodeproj -scheme Subvox -derivedDataPath build -allowProvisioningUpdates build
open build/Build/Products/Debug/Subvox.app
```

## How well it works

In Joe's own demo, with 5 words (yes, no, next, back, stop) and 10 takes each:

- Accuracy was 48%. Chance with 5 words is 20%, and the p-value was 0.002. So the motion carries a real signal.
- In the decode test it read "no" as "next". Joe said "it's not great".
- He said the words out loud and moved his head, so it was not a clean silent mouthing test.

Subvocal's founder wrote that they tested motion sensors on glasses, masks and earbuds. "It works for a few discrete classes like classifying between 5 words", but it breaks down at 10,000 words. So Subvocal uses radio sensing instead, and claims 85 to 92% word accuracy. That is a company claim, with no independent test.

## Watch out

- subvox is a 5 word prototype, not a dictation app. It has no words per minute number and does not match Subvocal.
- AirPods motion is low rate (about 25 Hz). The speech accelerometer and the inward mic are not exposed, so it sees jaw and head movement, not your voice.
- Templates are per user and per session. If you take the AirPods out and put them back, the signal can shift.
- If you pick the AirPods as the mic input, they switch to the Bluetooth headset (HFP) profile.
- subvox is free. Subvocal's glasses were on preorder ($499 Early Bird, now sold out), with a ship estimate of Q1 2027, subject to FCC approval, US only.
- I did not run subvox myself. The results above are from Joe Blau's demo.

Sources: the [subvox README](https://github.com/joeblau/subvox) (read on December 1, 2026), Joe Blau's post and demo video, and Subvocal's founder posts and site (checked November 6, 2026).
