---
title: "GTA 6 Is Running on PSVR2 Through a Jailbroken PS5 Pro"
description: "Modder Nayr has GTA 6 running in 6DOF on a PSVR2 — but only on a jailbroken PS5 Pro, and nothing has been released. Here's what the demo actually shows and what it doesn't."
pubDate: 2026-12-05
lastUpdated: 2026-12-05
author: "Ian"
category: "news"
heroImage: "/images/articles/gta6-psvr2-jailbreak-hero.jpg"
tags: ['gta-6','psvr2','ps5-jailbreak','vr-mod','rockstar']
relatedPages:
  - id: gta-5
    kind: game
    note: "GTA V in VR through R.E.A.L. and VorpX — the predecessor modders measure against."
  - id: red-dead-redemption-2
    kind: game
    note: "Rockstar's other open world, also playable in VR through community mods."
  - id: cyberpunk-2077
    kind: game
    note: "Another dense city built for a headset, via UEVR and VR mods."
  - id: gta-vr-ranked
    kind: article
    note: "Our ranking of the GTA games you can actually play in VR today."
---

A modder going by Nayr has GTA 6 running in VR on a PSVR2. I read the full 26-minute interview, and there is still no release. Nothing is out, nobody outside that interview has run it, and the only thing that exists is a prototype on one jailbroken console.

The demonstration is in a 26-minute interview posted by Without Parole on December 3 (["Jailbroken: GTA6 Running on PlayStation VR2"](https://youtu.be/7Ld-2qLmzss)), after clips surfaced on X on December 1. VR outlet [vr.org](https://vr.org/gta-6-vr) has described the same demo second hand and warns not to download anything offered as it. The interview is public; the demo has not been independently tested.

## What Nayr actually built

The jailbreak is on the console side. Nayr bought a refurbished PS5 Pro on older firmware (11.x), kept a separate base PS5 for online, and jailbroke the Pro. GTA 6 requires firmware 14.23; the console runs a decrypted, patched copy on 13.60, the current ceiling for the PS5 jailbreak scene. A patched retail console cannot run that chain, which is what makes it fragile.

Inside the headset, the game loads to the normal PSVR cinematic screen, a frame-generation library is injected, VR switches on, and the player drops into first person. Nayr confirms 6DOF in the interview — "you can see the 6 degrees of freedom" — and calls it still a little janky.

Nayr says Rockstar built a first-person mode and pulled it late, and that a community "six patch" repository re-enables those settings via a flag. Rockstar has not commented. The footage shows a first-person camera in VR; the story of why it exists is his account.

The mod keeps DualShock input as the default, with a recenter shortcut (L1 + R1 + Triangle) and an optional "eyes on aim" mode where the gun follows your look. The HUD and minimap render in view. A VR settings menu covers sharpening, resolution and depth, and eye tracking is used for sharpening rather than foveated rendering, as Nayr is careful to say. Third-person camera whips in cars and fights, and vehicle animations flip the view out to third person before returning to first.

On performance, Nayr describes a 30 fps flat base. He enables a 40 fps unlock patch, and frame generation produces three generated frames per rendered frame, which he describes as reaching roughly 120. I treat that as his description of the pipeline, not a measured benchmark. The caveats are his own. Head movement ignores the generated frames, and moving objects smear because the generator leans on the game's motion vectors. Render resolution settles at 1290p with a Pro eye resolution of 1.4x, and he says it should run on a base PS5 at 1080 or 720.

The artifacts are visible. Stereo edges show a configurable mirror or blur outline; a black bounding box tracks the edge of the field of view with a slight delay and can be faded; chain-link fences look bad. Dense glass towers push ray-traced reflections and stutter, and explosions crater the frame rate. Weather costs nothing — Nayr toggles thunderstorms live with no hit.

## The wider GTA 6 modding scene

Nayr's VR work sits inside a larger modding effort. There is no PC version of GTA 6 — Rockstar has not dated Windows — so the scene works from leaked and decrypted console builds rather than emulating a shipped game. Take-Two's DMCA notices say "unauthorized third parties have unlawfully obtained and distributed online proprietary Xbox and PlayStation 5 builds" from around 20 November; because consoles and PCs share x86-64 hardware, teams recompile those binaries into Windows executables.

Take-Two has answered with a DMCA campaign. There are 22 GitHub notices filed on 24 November, 1 December and 3 December, covering roughly 3,007, 7,857 and 3,028 repositories — about 13,900 by GitHub's counts, overlapping and not deduplicated, while press reports say "more than 10,000." The reported 180,000-member "Leonida" Discord was shut down in late November.

The scene splits three ways. Unofficial PC-port builds are already out, including ReVIctory (AMD-only at first), the "Whiplash" test, forks like Victory, Vice-Tay, ScarlettPort and TuxBox, a "Leonida" mod menu in v0.4 beta, and a jailbreak-side PS5 60 fps patch that reporting says adds only a few frames while pushing temperatures hard. Still in progress are NVIDIA, macOS and Linux ports, a polished launcher, Nayr's PSVR2 mod, and the community "six patch" that re-enables first-person settings Nayr says Rockstar cut. PS5-emulator footage, verified 6DOF and 120 fps on a jailbroken Pro are the rumors; none has been independently shown, and Decrypt warns most are fake.

GTA V's mod scene is the model. GTA 6 has no PC version, which leaves modders and Nayr's headset demo filling the same gap. The risks are specific. PSN account and console bans hit jailbroken hardware; retail GTA 6 needs firmware 14.23 while the jailbreak ceiling is 13.60; and Take-Two's takedowns land on every build and patch.

## The demand behind the demo

The demo draws six-figure views because the demand is enormous. Take-Two's 20 November [release](https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records) says GTA 6 sold 32.5 million units pre-release and $3.79 billion in day-one retail sales, the company's estimate of worldwide spend through 19 November, far above GTA V's 2013 launch-day record of $815.7 million. Sony added on 24 November that more than 39 million PS5 players logged 683 million hours in three days, roughly 17.4 each. Metacritic sits at 99.

Every post-launch figure is an estimate. Alinea Analytics has estimated roughly 53 million units and $4.7 billion in the first week, plus $5 billion-plus by 3 December; Sensor Tower about 55 million units and $4.81 billion by 30 November. No official post-launch total exists; Take-Two's next earnings call is February 2027. These are analyst models, none audited.

The development history matches that scale. Bloomberg's Jason Schreier [reported](https://www.bloomberg.com/news/articles/2026-10-14/the-making-of-grand-theft-auto-vi) preliminary work in 2014, pre-production from 2015, and full production from roughly 2018 — about 12 years from concept to release, 6 to 8 in full production. Rockstar's headcount grew from 2,441 in 2018 to 4,711 in 2026. No budget has been confirmed. Rockstar denied the $1.5 billion rumor, Schreier calls it "the most expensive game ever created," and industry estimates top $1 billion. Treat any dollar figure as reported, not confirmed.

GTA 6 is not the best-selling game of all time. At an estimated 55 million units it is a fraction of Minecraft's 425 million-plus and about a quarter of GTA V's roughly 235 million. It is one of the biggest launches by revenue ever; the all-time unit leader is still Minecraft. That demand is why the modding scene and the PSVR2 demo matter. Tens of millions of players, a 30 fps console cap, and no official VR path or PC date leave a gap the community is chasing.

## Why it matters, and why it doesn't yet

GTA 6 shipped on 19 November 2026 on PS5 and Xbox Series only: 30 fps, no VR mode, Windows still TBA. There is no Rockstar VR path and no Sony-sanctioned way to push a flat game into a headset. Nayr's work builds on the PS5 homebrew scene's recent progress, and a 30 fps console game was not supposed to run in VR at all.

It stays a prototype because of that origin. The release plan is an ELF payload for a payload manager; nothing is out. Nayr expects the community to patch in Move controllers and body tracking after release, and to resolve the patch conflicts that make different mods fight over the same memory. Take-Two is running a DMCA campaign against GTA 6 PC-port projects, and a jailbroken console carries PSN and account risk.

The demo is real as a claim. It is not in anyone's hands. Running on a PSVR2 and being available are different things, and that gap is the story. I would wait for the ELF payload and a second test before calling it playable.
