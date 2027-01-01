---
title: "How to Burn Captions into a Video (Without a Terminal)"
slug: how-to-burn-captions-into-video
description: "How to burn captions into a video so they're permanent: what burned-in means, editor and app methods, and when FFmpeg or HandBrake is worth it."
lang: en
keyword: how to burn captions into video
date: 2026-12-06
category: tutorial
motif: caption
cover: "Burned-in captions"
coverAlt: "Cover: word-by-word captions and the title “Burned-in captions”. An illustration, not an editor screenshot."
disclosure: "#ad · affiliate links"
---

To “burn” captions, also called hardcoding or burned-in captions, means drawing the text onto the video frames themselves. The words become part of the picture. Nobody can switch them off, they survive a download, and they look the same on TikTok, Reels, Shorts and WhatsApp. That's different from a caption track (an SRT or a platform's closed captions), which a player can hide or restyle.

Google also suggests “how to burn subtitles into video permanently” and a string of tool names: VLC, HandBrake, Premiere, DaVinci, Final Cut. Those are real methods. Most short-form creators never need them, because a captioning app or an editor can export a new MP4 with the text already in the image.

## When burned-in captions are the right choice

Use them when:

- the video will be watched with the sound off,
- you want one file on several platforms,
- you care about font, colour and word-by-word highlighting,
- you don't want to depend on each app generating its own captions.

Avoid them, or offer a track as well, when:

- viewers must be able to turn captions off,
- you need several languages as switchable tracks,
- a platform's own translated captions matter (some of those features don't run on top of burned-in text).

You can combine both: burn a styled caption in for social, and upload an SRT on YouTube for accessibility. Preview so the two don't stack.

## Method 1: a captions app or web tool (usually the fastest)

Tools built for auto captions transcribe the speech, let you correct words, apply a style, and export a video with the text already rendered. That's burning, even if the button just says **Export**.

Typical steps:

1. Finish the edit of picture and sound first.
2. Upload the file and set the spoken language.
3. Generate captions and proofread names and numbers.
4. Place the lines away from the bottom and side UI.
5. Export MP4. The new file is the burned-in version; your original stays untouched if you export a copy.

Submagic works this way in the browser. According to its site on 6 Dec 2026, it supports 118 languages, times captions word by word, and lets you edit any word. The free plan needs no credit card and lets you preview captions, but exporting the video requires a paid plan. Paid plans start at USD 19 a month, or USD 12 a month billed yearly. Details: [Submagic pricing plans](/en/blog/submagic-pricing-plans). Reviews and the no-refund policy: [Submagic review](/en/blog/submagic-review-2026).

*As of 1 Jan 2027 (Submagic plan information).*

[Preview captions on one test clip with Submagic's free plan](https://submagic.co/?via=adrian-99c6f8&fp_sid=blog-how-to-burn-captions-into-video). The free plan lets you preview the result, but you need a paid plan to export the captioned video.

CapCut, Canva, VN and similar editors also burn captions when you export after adding auto captions or text layers. See [CapCut alternative for captions](/en/blog/capcut-alternative-for-captions) and, for phone-specific steps, [how to add captions to a video on iPhone](/en/blog/how-to-add-captions-to-a-video-on-iphone). If you are choosing which paid app to buy for Reels and TikTok, use [best AI captions app for Reels and Shorts](/en/blog/best-ai-captions-app-for-reels-and-shorts/). A head-to-head of two caption tools: [Submagic vs Captions](/en/blog/submagic-vs-captions/).

## Method 2: you already have an SRT

If the transcript exists, you still need a program to composite it onto the frames.

- **HandBrake** (free, desktop): import the video, open the Subtitles tab, add the SRT, and enable **Burn In**, then encode a new file. This is a common, documented path and doesn't require a command line.
- **FFmpeg** (free, command line): you pass a video and an SRT through a subtitles filter and get a new file. Guides often use a command along the lines of mapping the SRT onto the video while copying or re-encoding the audio. It's powerful and easy to get wrong (path to the SRT, font, quality). I'm not pasting a copy-ready command here because a wrong flag can cost you quality; follow a current FFmpeg reference if you're comfortable in a terminal.
- **Premiere, Final Cut, DaVinci Resolve**: import the SRT or caption file, place it on the timeline, and export a video. The captions are burned in if you export them as part of the picture rather than as a separate sidecar track. Check the export dialog; these programs can do both.

VLC can play a movie with an external SRT, and some versions can convert with burned-in subtitles, but the menus differ by operating system and the quality depends on the encode settings. For a creator's TikTok workflow, an editor or caption tool is usually less brittle.

Premiere, mentioned above, is a full paid editor. If you have not bought it yet and mainly publish short videos, read [Adobe Premiere Pro vs Submagic](/en/blog/adobe-premiere-pro-vs-submagic/) to compare the cost of a full editor with a tool focused on captions.

## What “permanent” really means

Once captions are burned in, you cannot remove them cleanly without the original un-captioned file (or a lot of messy inpainting). Keep the source video and, if you have one, the SRT. If you need a second language, export a second file rather than trying to peel the first text off the picture.

Quality can drop if you re-encode a file that was already compressed. Work from the highest-quality cut you have, and don't stack four generations of exports.

## A note on TikTok, Reels and Shorts

Burned-in captions are the reason a clip still makes sense when someone saves it or when a platform's auto captions fail. If TikTok isn't generating a track, that's a separate issue; see [TikTok auto captions not working](/en/blog/tiktok-auto-captions-not-working). For language versions, pair this method with [how to translate captions on TikTok](/en/blog/how-to-translate-captions-on-tiktok).

The first line of the video still has to earn the second of attention. Use the free [50 hooks for short videos (PDF)](/en/50-hooks.pdf) and the [Klipowo homepage](/en/).

New at the end of 2026: [Telegram TinyASR](/en/blog/telegram-tinyasr/), a free model that turns speech into text offline, including Polish.

## FAQ

### What's the difference between burning captions and adding an SRT?
An SRT is a sidecar file a player can show or hide. Burning composites the words into the image. Social apps mostly want the second kind.

### Can I burn captions on a phone?
Yes. Export from CapCut, Edits, or another mobile editor after adding captions, or use a browser tool. You don't need FFmpeg on a phone for this.

### Will burned-in captions hurt accessibility?
They help people watching without sound, but they can't be turned off or passed to a screen-reader-friendly track. Where you can, also offer a caption file.

### Why do some how-tos start with FFmpeg or HandBrake?
Those tools are common when you already have an SRT and a desktop file, for example a lecture or a film. For a 30-second Reel, a captions export is usually simpler.

### Can I remove burned-in captions later?
Not reliably. Keep the original.

*Sources (checked 6 Dec 2026): common documented behaviour of burned-in versus sidecar captions, HandBrake and FFmpeg reference guides, CapCut and Submagic product pages.*
