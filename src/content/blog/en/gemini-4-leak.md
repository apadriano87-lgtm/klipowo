---
title: "Gemini 4 leak: what was stolen from Google and is your data safe?"
slug: gemini-4-leak
description: "Gemini 4 leak: what Google and Alphabet say was taken on 24–25 December 2026, what is still unknown, and whether Gemini users need to worry."
lang: en
keyword: Gemini 4 leak
date: 2026-12-31
updated: 2026-12-31
category: trend
motif: trend
cover: "Gemini 4 leak"
coverAlt: "Illustration: rising bars as a topic diagram, not a measurement chart and with no company logos."
disclosure: "#ad · affiliate links"
---

Google confirms that an attacker copied code from versions of two Gemini 4 models, but says there are no signs of access to customer or user data. On 29 December 2026 Alphabet, Google’s parent company, reported the incident to the US Securities and Exchange Commission (SEC) as a material cybersecurity incident. Google described it on its blog the same day.

**In short:** On 24 and 25 December 2026 an attacker broke into a standalone cloud testing environment hosting Gemini models. The attacker exploited a vulnerability involving an employee credential and obtained “copies of code from versions” of two widely available models: Gemini 4 Hydrogen and Gemini 4 Carbon. Google says it blocked the attacker’s access and that there are no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data. It has also seen no indication that the attacker reached its other models, including unreleased ones. What exactly was copied, and who did it, is not known. As of 31 Dec 2026.

## What happened

Alphabet’s Form 8-K, filed on 29 December 2026, describes the event in a few sentences:

> “On December 24 and 25, 2026, Google LLC (“Google”), a subsidiary of Alphabet Inc. (Alphabet”), experienced a cyber intrusion into a standalone cloud testing environment hosting Gemini models. The attacker exploited a vulnerability involving an employee credential to obtain copies of code from versions of two widely available AI models - Gemini 4 Hydrogen and Gemini 4 Carbon.”

Google published the same account on 29 December 2026 in a blog post titled “Unauthorized exfiltration from a testing environment”, signed by Heather Adkins (VP, Security Engineering) and Chris Betz (CISO, Google Cloud).

Two phrases matter. First, this was a “standalone” testing environment, not the systems that serve users. Second, Google writes about “copies of code from versions” of the models, not about the theft of the models themselves.

## What Google says about data and models

The 8-K and the Google blog post continue in the same words:

> “Google’s security teams blocked the attacker’s access to the testing environment. There are no signs of model tampering, insider involvement, or unauthorized access to customer, user, or training data.”

And:

> “Google has seen no indication that the perpetrator accessed its other models – including its unreleased, next-generation offerings, and its products and operations continue to operate normally.”

Google adds that it is working with law enforcement to investigate the incident and identify the attacker. On 30 December 2026 The Verge, citing the Financial Times and “a person familiar with the matter”, reported that the FBI is investigating. That is a media report, not a statement in the official filing.

## What is still unknown

The 8-K and the Google blog post, checked on 31 Dec 2026, do not say:

- what exactly the copied “code” was: model weights, code that runs the model, or tools around the test setup,
- whether the copied versions are the same versions Google serves to customers,
- who the attacker is, or whether the code has leaked or been published anywhere,
- details of the vulnerability involving an employee credential.

That is why some coverage is careful. Tom’s Hardware notes that the phrase “copies of code” would seem to rule out the theft of model weights, the numbers that determine how a model processes data. That is the outlet’s interpretation, not a statement by Google. SiliconANGLE writes that Google did not specify exactly what code was taken. The Verge adds that the extent of what was stolen remains unconfirmed.

Reports also differ on release dates. Android Authority says Gemini 4 Carbon came out in October and Hydrogen in November 2026, while The Verge says both were released in November 2026. This article does not settle that difference.

## Is your data safe?

According to Google, yes: the company says there are no signs of unauthorized access to customer, user, or training data, and that its products operate normally. None of the sources say that Gemini conversations, files or user accounts leaked.

What remains unknown is about model code, not user data. Even if the copied code turns out to be valuable to competitors or attackers, that does not automatically mean anyone saw your data.

A few sensible steps, regardless of this incident:

- Do not click links in emails or messages that mention a “Gemini leak” and ask you to sign in. Such messages can be phishing.
- Sign in to your Google account only through the official site or app.
- If you want, check recent activity in your Google account settings and turn on two-step verification. That is good practice for any account, not a response this incident requires.

## What this means for people who use AI tools

For everyday work with Gemini, ChatGPT or video tools, this news does not change how you use the apps. It does show that the code of AI models has become a target. Google itself writes that it has seen a number of attempts to access, distill, or exfiltrate code of AI models from Google and other AI companies.

## Read next

- [What will AI do in 2027? 15 predictions from the Microsoft AI chief](/en/blog/what-will-ai-do-in-2027/)
- [OpenAI Skydive: what is it and how does ChatGPT use your computer?](/en/blog/openai-skydive/)
- [Do AI agents talk to each other in a language humans don't understand?](/en/blog/neuralese/)
- [AI video editors 2026](/en/blog/ai-video-editors-2026/)
- [Klipowo blog, AI trends](/en/blog/)

<p class="sources">Sources (checked 31 Dec 2026): Alphabet Inc., Form 8-K, Item 1.05, filed 29 Dec 2026, SEC: https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm; Google, Heather Adkins and Chris Betz, “Unauthorized exfiltration from a testing environment”, 29 Dec 2026: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/; The Verge, Jess Weatherbed, “Google’s Gemini AI code breach is being investigated by the FBI”, 30 Dec 2026: https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi; Tom’s Hardware, Chandraveer Mathur, “Hackers steal ’copies of code’ for Google’s Gemini 4 Hydrogen and Carbon models”, 30 Dec 2026: https://www.tomshardware.com/tech-industry/cyber-security/google-reports-that-hackers-got-their-hands-on-copies-of-code-related-to-its-latest-gemini-4-models-company-stops-short-of-saying-that-crucial-model-weights-were-stolen; SiliconANGLE, Maria Deutscher, “Hackers steal code of Google’s Carbon and Hydrogen models”, 29 Dec 2026: https://siliconangle.com/2026/12/29/hackers-steal-code-of-googles-carbon-and-hydrogen-models/; Android Authority, Akshay Gangwar, “Google says an attacker made off with Gemini 4 Hydrogen and Carbon code”, 30 Dec 2026: https://www.androidauthority.com/google-gemini-4-hydrogen-carbon-code-stolen-3750838/</p>

## FAQ

### What was stolen in the Gemini 4 leak?

According to Alphabet and Google, the attacker obtained “copies of code from versions” of two models: Gemini 4 Hydrogen and Gemini 4 Carbon. Google did not specify exactly what that code was, and the extent of what was taken remains unconfirmed.

### When did the Google breach happen?

On 24 and 25 December 2026, in a standalone cloud testing environment hosting Gemini models. Alphabet reported the incident to the SEC on 29 December 2026.

### Did Gemini user data leak?

Google says there are no signs of unauthorized access to customer, user, or training data, and no signs of model tampering.

### Did the attacker get Google’s unreleased models?

Google says it has seen no indication that the perpetrator accessed its other models, including its unreleased, next-generation offerings.

### How did the attacker get into the testing environment?

According to Google, the attacker exploited a vulnerability involving an employee credential. Google did not give details of that vulnerability.

### Is it known who stole the Gemini 4 code?

No. Google says it is working with law enforcement to identify the attacker. The Verge, citing the Financial Times, reported that the FBI is investigating.
