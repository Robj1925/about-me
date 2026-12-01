---
title: "Siri AI App Skills Setup Guide: Apple's SKILL.md Files"
date: "2026-11-18"
excerpt: "Apple's Siri AI developer preview lets any app add tools and skills, and the skills are SKILL.md files in a subset of the Agent Skills format. Here is what you need, the file rules and the limits."
thumbnail: "assets/images/blog-thumbnails/siri-ai-app-skills-skill-md-setup-guide.jpg"
tags:
  - Apple
  - Siri
  - Agent Skills
  - Claude Skills
  - iOS Development
guide: true
---

This page is the setup guide for Siri AI app skills, the SKILL.md files from my video.

Get the Claude Code skills and workflows I use to automate my content and my business in the [AI Academy community on Skool](https://www.skool.com/ai-academy-with-robby-6849/about).

## Links

- Announcement (November 3, 2026): [Siri AI is now open to all developers](https://developer.apple.com/news/?id=gdk2umrf)
- Docs: [Siri AI Developer Preview](https://developer.apple.com/documentation/appintents/siri-ai-developer-preview)
- Docs: [Orchestrating complex actions with app skills](https://developer.apple.com/documentation/appintents/orchestrating-complex-actions-with-app-skills)
- Spec: [Agent Skills specification](https://agentskills.io/specification)

## What it is

On November 3, 2026, Apple opened the Siri AI Developer Preview to any app, with the iOS 27.3, iPadOS 27.3, macOS 27.3 and visionOS 27.3 betas. Apps bring their actions and content into Siri AI with App Intents, so people can ask in plain language.

There are two parts:

- **Tools.** One Swift macro, `@AppIntent(.tool)`, turns an App Intent into a tool Siri can call. You skip it if the intent already uses a Siri schema.
- **App skills.** A skill tells Siri how to combine your tools for a bigger request. Each skill is a `SKILL.md` file.

Apple's docs say "App skills use a subset of the Agent Skills format" and link the Agent Skills spec. The agentskills.io site says the format "was originally developed by Anthropic, released as an open standard." So if you have written a Claude skill, you already know the shape.

## What you need

- Xcode 27.3 and the 27.3 beta SDKs.
- A device that supports Apple Intelligence, on a 27.3 beta, set to a supported language (English, French, Japanese, Korean, Portuguese or Spanish).
- A region where Apple Intelligence and Siri AI are available. Siri AI is not available in the EU on iOS, iPadOS and watchOS, and not for users under 13.

## Setup guide

1. Mark an App Intent as a tool with `@AppIntent(.tool)`.

2. Add a `Skills.skillsbundle` to your app. Each skill is a folder with one `SKILL.md`:

```text
Skills.skillsbundle/
└── Skills/
    ├── name-of-skill-01/
    │   └── SKILL.md
    └── name-of-skill-02/
        └── SKILL.md
```

Name each folder after the skill, with lowercase letters, numbers and hyphens only.

3. Write the frontmatter. This is Apple's own example:

```yaml
---
name: flight-add
description: This skill guides the user through adding a flight to TravelPlanningExample.
---
```

- `name`: 1 to 64 lowercase characters (letters, digits, hyphens). It must match the folder name.
- `description`: one line, not empty, 1024 characters at most. Siri reads it to decide if the skill applies, before it reads the body.

4. Write the body in Markdown, up to 10,000 characters. Tell Siri which tools to use for the job and how they fit together.

5. Test it. Build with Xcode, sign with a development profile and run it on a supported device, or give the build to internal testers in TestFlight.

## How it differs from a Claude skill

- Only `name` and `description` are allowed in the frontmatter.
- No scripts, no reference files and no other files in the skills bundle. Only the `SKILL.md`.
- Skills are guidance, not a script. Apple says: "You can't use app skills to enforce deterministic behavior." Siri does not run the tools in your skill one after the other.

## Watch out

- **It is a developer preview.** It works only in your own Xcode builds and for internal TestFlight testers. It is not available to external TestFlight testers or to App Store versions.
- **App Store submissions open in the spring.** Apple says Siri AI ships to customers "in a few months".
- **The API may change** during the preview.
- **Terms are not out yet.** Apple says it will follow up with more details about the terms and usage policies.
- **Daily limits.** Siri AI has daily usage limits, and Apple says expanded access will be available for a fee in the future.
- I have no Xcode, so I did not build a skill myself. Everything here is from Apple's posts and docs.

Sources: [Apple Developer News, November 3, 2026](https://developer.apple.com/news/?id=gdk2umrf), the [Siri AI Developer Preview](https://developer.apple.com/documentation/appintents/siri-ai-developer-preview) and [app skills](https://developer.apple.com/documentation/appintents/orchestrating-complex-actions-with-app-skills) docs, and [agentskills.io](https://agentskills.io/specification), read on December 1, 2026.
