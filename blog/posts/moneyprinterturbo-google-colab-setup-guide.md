---
title: "MoneyPrinterTurbo Setup Guide: Free AI Videos in Google Colab"
date: "2026-12-11"
excerpt: "MoneyPrinterTurbo makes a full video from one sentence: script, voiceover, stock footage and subtitles. This guide runs it in Google Colab with three free keys, so you install nothing and pay nothing."
thumbnail: "assets/images/blog-thumbnails/moneyprinterturbo-google-colab-setup-guide.jpg"
youtubeId: "ZoAQIgE3w04"
tags:
  - AI Video
  - MoneyPrinterTurbo
  - Google Colab
  - Open Source
  - Free Tools
guide: true
---

This page is the setup guide for MoneyPrinterTurbo, the free AI video generator from my video. It has every link and every step in the order I did them.

Get every free AI video generator I test, with setup guides, in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Repo (English README): [github.com/harry0703/MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)
- Google Colab notebook: [open MoneyPrinterTurbo.ipynb in Colab](https://colab.research.google.com/github/harry0703/MoneyPrinterTurbo/blob/main/docs/MoneyPrinterTurbo.ipynb)
- ngrok auth token: [dashboard.ngrok.com/get-started/your-authtoken](https://dashboard.ngrok.com/get-started/your-authtoken)
- Gemini API key: [aistudio.google.com/app/api-keys](https://aistudio.google.com/app/api-keys)
- Coverr API key: [coverr.co/developers](https://coverr.co/developers)

## What it is

MoneyPrinterTurbo is an open source tool by harry0703. You give it a video subject, and it writes the script, finds stock footage, adds a voiceover and subtitles, and gives you a finished video. The licence is MIT. The repo had 148,840 stars on GitHub on December 11, 2026, and the version in my video is v1.3.12.

The repo has an English page and a Chinese page. Use the English link above.

## What you need

- A Google account, for Colab and for the Gemini key.
- A free ngrok account. ngrok gives your Colab session a public link, so you can open the app in your browser.
- A free Gemini API key. Gemini writes the script and the keywords.
- A free Coverr API key. Coverr supplies the stock footage.

You do not need a credit card for any of them.

## Setup guide

### 1. Open the notebook and set the runtime

1. Open the [Colab notebook](https://colab.research.google.com/github/harry0703/MoneyPrinterTurbo/blob/main/docs/MoneyPrinterTurbo.ipynb).
2. Click **Runtime**, then **Change runtime type**. Select **T4 GPU** and save.
3. Click **Connect**.

### 2. Install MoneyPrinterTurbo

1. Run the first cell with the play button.
2. Click **Run anyway** when Colab asks.
3. Wait some minutes. The cell is done when it prints `MoneyPrinterTurbo is ready in /content/MoneyPrinterTurbo`.

### 3. Add your ngrok token

1. Open the [ngrok token page](https://dashboard.ngrok.com/get-started/your-authtoken). Sign up or sign in (Google sign in works).
2. Click **Copy** next to your auth token.
3. Go back to Colab and run the second cell.
4. Paste the token in the box and press Enter. The cell prints `ngrok authentication configured`.

### 4. Launch the app

1. Run the third cell.
2. Scroll to the bottom of its output and click the link.
3. On the ngrok page, click **Visit Site**. The first load can be slow.
4. Close the welcome tour.

### 5. Set up Gemini (the script writer)

1. In the app, open the LLM list and select **Google Gemini**. Then click **Configure provider**.
2. Open [Google AI Studio](https://aistudio.google.com/app/api-keys) and sign in.
3. Create a project, then click **Create API key** for that project.
4. On the **API Keys** page, copy the key.
5. Paste the key in the app and press Enter.
6. Set the model name to `gemini-3.8-flash` and press Enter.
7. Click **Test Model Connection**. A green message means it works.

Use Gemini 3.8 Flash. The larger Gemini models hit the rate limit very fast on a free key.

### 6. Set up Coverr (the stock footage)

1. In the app, click **Configure provider** next to Material Source. Select **Stock Video**, then **Coverr**.
2. Open [coverr.co/developers](https://coverr.co/developers) and click **Get API Key**.
3. Give your app a name and a description, then create the key. The free tier gives 50 requests per hour.
4. Copy the key, paste it in the app, and press Enter. If you do not press Enter, the app does not save the key.

Pexels and Pixabay are in the list too, but their free keys are strict at this time. Coverr is the one that worked for me.

### 7. Make your video

1. Type your video subject. Mine was "how to be super rich fast". Press Ctrl+Enter (Command+Enter on a Mac).
2. Click **Generate Script & Keywords with AI** and wait.
3. Read the keywords. Keep them generic and basic.
4. Select a voice. Microsoft Edge TTS is free.
5. Check the subtitle settings.
6. Click the generate button at the bottom of the page. The logs below it show each step.

## Watch out

- Specific keywords give an error. My first run stopped with `failed to download video materials from coverr`. I made the keywords more generic and the second run worked.
- Press Enter after every key and after the model name.
- The video is not perfect. It has a voiceover, subtitles and B-roll, which is sufficient for a simple short.
- Colab sessions end. When your session stops, the ngrok link stops too. Run the three cells again to get a new link.
- Keep your keys private. Do not show the ngrok token, the Gemini key or the Coverr key on screen.

## More settings to try

You can change the voice, the stock footage source and the LLM in the same settings window. The app also has options for the aspect ratio, the clip length and the subtitle style.

MoneyPrinterTurbo is by harry0703. The picture on this page is from my own recording of the app.
