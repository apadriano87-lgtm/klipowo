---
title: "Telegram TinyASR: free offline speech-to-text, and does it support Polish?"
slug: telegram-tinyasr
description: "Telegram TinyASR turns speech into text on a phone, computer or in the browser, without uploading the recording. Does it support Polish, what is the license, and how to try it."
lang: en
keyword: Telegram TinyASR
date: 2027-01-01
updated: 2027-01-01
category: trend
motif: trend
cover: "Telegram TinyASR"
coverAlt: "Illustration: rising bars as a topic diagram, not a measurement chart and with no company logos."
disclosure: "#ad · affiliate links"
---

Yes, Telegram TinyASR supports Polish. It is a speech recognition library that turns a recording into text directly on a phone, computer or in the browser, so the audio does not have to go to any server. On 29 December 2026 the project switched to the Apache 2.0 license, and the same day Pavel Durov wrote that anyone can use the model for free in their own projects.

**In short:** TinyASR runs locally, offline, and according to the project it covers 75 languages and script variants. Polish is on the language list of the Hugging Face repository, it shares a model with Czech and Slovak, and the official browser demo has a “Polish, Czech, Slovak” option. The models are small: about 30–38 MiB to download. Since 29 December 2026 the code and the model files are under Apache 2.0, which also allows use in commercial apps. For creators it is a way to get free transcription and a draft of captions without uploading footage, but it is a library for developers, not a ready-made caption editor. As of 1 January 2027.

## What is Telegram TinyASR

TinyASR is a library written in Rust plus a set of compressed speech recognition models. The GitHub repository describes it as a “Lightweight speech recognition library and collection of quantized INT4 models bringing competitive, multilingual ASR accuracy at a tiny download size (~30–38 MiB per model) for 75 languages to every device — mobile, desktop, and browser (WebAssembly).”

Key features according to the project README:

- models take about 30–38 MiB compressed and around 120 MiB of RAM while running,
- the library runs on Android, iOS, desktop computers and in the browser through WebAssembly,
- text can appear live while you speak, and once a recording ends a second pass refines the transcript with fuller context,
- the output includes punctuation, capitalization and word timestamps, and longer texts (over 300 characters) are split into paragraphs,
- voice activity detection (Silero VAD) and spoken language identification (tinylid) are included.

The GitHub repository belongs to the account dkaraush, and the models are published on Hugging Face under the TelegramMessenger account. The first commit in the repository is from 10 November 2026, and the models appeared on Hugging Face on 17 December 2026. The project drew wide attention at the end of December, after Durov’s posts.

## Does TinyASR support Polish?

Yes. Polish is on the language list of the TelegramMessenger/TinyASR model card on Hugging Face (code “pl”). The repository contains the model file `pl-cs-sk`, a shared model for Polish, Czech and Slovak added on 3 December 2026. The official browser demo lists “Polish, Czech, Slovak” in its model selector.

In the results table in the README, the Polish, Czech and Slovak model is 30.3 MiB. For Polish, the authors report a word error rate (WER) of 7.0% on FLEURS and 6.0% on Common Voice 17, compared with 11.9% and 10.6% for Google ML Kit. These are the authors’ own tests, which we have not checked independently.

## What the Apache 2.0 license changed

On 29 December 2026 the repository received the commit “License update from GPL-v3 to Apache 2.0”. A day earlier, on 28 December, a license exception for app stores was added, and on 29 December it was removed along with the license change. The current README says: “tinyasr, including the model files in `models/`, is licensed under the Apache License 2.0”. The Hugging Face model card also lists Apache 2.0.

The difference is practical. Under GPLv3, an app that shipped TinyASR had to release its own code under the same terms, which ruled it out for most closed-source commercial programs. Apache 2.0 allows using, modifying and distributing the code in closed-source apps too, as long as the copyright and license notices are kept.

The same day, 29 December 2026, Pavel Durov wrote on X: “As I promised earlier this month, TinyASR can now be used by anyone in their projects for free (Apache 2.0 license).”

A few hours earlier Durov had also written that TinyASR is “the #1 model on Hugging Face across all categories” and called it “the best on-device speech-to-text model in 75 languages.” That is his claim. We have not checked that ranking independently.

## What this means for video creators

For people who make shorts, reels and YouTube videos, three things matter most:

- **Privacy.** The recording is processed on the device. That helps with material you do not want to upload to the cloud, such as client calls or unpublished videos.
- **No per-minute fees.** The model is free and runs locally, so the transcription itself needs no subscription or paid API.
- **Polish included.** Polish transcription is possible offline, and the output has punctuation and word timestamps, which are the basis of captions.

There are limits too. TinyASR is a library for developers, not an app with an “add captions” button. By itself it does not style captions, add emojis or word animations, or export a finished video with burned-in captions. Turning a transcript into a caption file or captions on a video takes another tool or your own code. To see the whole process from transcription to export, read [how to burn captions into a video](/en/blog/how-to-burn-captions-into-video/).

## How to try TinyASR

The easiest way is the official browser demo, with nothing to install:

1. Open the [TinyASR demo](https://dkaraush.github.io/tinyasr/web/). The page says speech recognition runs in the page itself (WebAssembly) and that no audio leaves the device.
2. Pick a language. The selector offers “Auto-detect language” and a “Polish, Czech, Slovak” option.
3. Click “Record” to record your voice, or “Transcribe a file…” to load an audio or video file. You can also drop a file onto the page.
4. Wait for the transcript and check it by ear, especially names and numbers.

Developers can download the library and models from the [GitHub repository](https://github.com/dkaraush/tinyasr) or from [Hugging Face](https://huggingface.co/TelegramMessenger/TinyASR). Many community apps have already appeared around the project, for example for desktop dictation or live captions, but they are not official Telegram apps and we have not tested them.

## When a ready-made caption tool is the better choice

If you need styled captions on a short rather than a plain transcript, a dedicated AI caption editor is simpler. [Submagic](https://submagic.co/?via=adrian-99c6f8&fp_sid=blog-telegram-tinyasr) (affiliate link) creates captions from a recording and lets you style them. You can compare such tools in our roundup of the [best AI caption apps](/en/blog/best-ai-caption-apps/), and see the options for Instagram in [how to add captions to Instagram Reels](/en/blog/add-captions-to-instagram-reels/).

## Read next

- [How to Burn Captions into a Video (Without a Terminal)](/en/blog/how-to-burn-captions-into-video/)
- [Best AI caption apps in 2026: name the job first](/en/blog/best-ai-caption-apps/)
- [How to Add Captions to Instagram Reels: Built-in, Edits App and Burned-in](/en/blog/add-captions-to-instagram-reels/)
- [What will AI do in 2027? 15 predictions from the Microsoft AI chief](/en/blog/what-will-ai-do-in-2027/)
- [Klipowo blog, AI trends](/en/blog/)

<p class="sources">Sources (checked 1 Jan 2027): dkaraush/tinyasr repository on GitHub, README and commit history (including “Polish, Czech, Slovak language model”, 3 Dec 2026, and “License update from GPL-v3 to Apache 2.0”, 29 Dec 2026): https://github.com/dkaraush/tinyasr; Hugging Face, TelegramMessenger/TinyASR model card (license apache-2.0, language list including “pl”, created 17 Dec 2026): https://huggingface.co/TelegramMessenger/TinyASR; official browser demo: https://dkaraush.github.io/tinyasr/web/; Pavel Durov, Telegram channel, post of 29 Dec 2026: https://t.me/durov/585; Pavel Durov on X, posts of 29 Dec 2026: https://x.com/durov/status/2137949554876313742 and https://x.com/durov/status/2138023826835623977; H2S News, “Telegram’s TinyASR Is Now Apache 2.0: Offline Speech-to-Text in 75 Languages”, 31 Dec 2026: https://news.how2shout.com/telegrams-tinyasr-is-now-apache-2-0-offline-speech-to-text-in-75-languages/. Accuracy and speed figures come from the project authors’ own tests.</p>

## FAQ

### Does Telegram TinyASR support Polish?

Yes. Polish is on the language list of the model on Hugging Face, it shares a model with Czech and Slovak (file pl-cs-sk), and the official browser demo has a “Polish, Czech, Slovak” option.

### Does TinyASR work offline?

Yes. Speech recognition runs on the device: on a phone, a computer or in the browser through WebAssembly. According to the browser demo, no audio leaves the device. The model has to be downloaded on first use.

### Is TinyASR free?

Yes. Since 29 December 2026 the code and model files are under the Apache 2.0 license, and Pavel Durov wrote that anyone can use the model for free in their own projects.

### How big is a TinyASR model?

According to the project README, models are about 30–38 MiB compressed and take around 120 MiB of RAM while running. The Polish, Czech and Slovak model is listed at 30.3 MiB in the README table.

### Does TinyASR create finished video captions?

No. It is a speech-to-text library. The output has punctuation, capitalization and word timestamps, but styled captions, emojis or burning captions into a video require another tool.

### When did TinyASR switch to Apache 2.0?

On 29 December 2026, in the commit “License update from GPL-v3 to Apache 2.0”. The same day Pavel Durov announced that the model can be used for free.
