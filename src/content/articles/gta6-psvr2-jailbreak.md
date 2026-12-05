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

A modder going by Nayr has GTA 6 running in VR on a PSVR2. I read the full 26-minute interview, and what isn't there is a release. Nothing is out, nobody outside that interview has run it, and what exists is a prototype on one jailbroken console — not a product, a patch, or a mod you can download.

The demonstration is laid out in a 26-minute interview posted by Without Parole on December 3 (["Jailbroken: GTA6 Running on PlayStation VR2"](https://youtu.be/7Ld-2qLmzss)), after clips surfaced on X on December 1. VR outlet [vr.org](https://vr.org/gta-6-vr) has described the same demo at second hand and, like the rest of the coverage, warns plainly not to download anything offered as it. This is a report on what was shown and said — not independent verification, and not a test we ran.

## What Nayr actually built

The jailbreak here is the **PS5**, not the headset. Nayr bought a refurbished PS5 Pro that arrived on older firmware (11.x), kept a separate base PS5 for online play, and jailbroke the Pro. GTA 6 officially requires firmware 14.23; the console runs a decrypted, patched copy on firmware 13.60 — the current ceiling for the PS5 jailbreak scene. That chain is fragile by design. A patched retail console cannot run it.

Inside the headset, the game loads to the normal PSVR cinematic screen, then a frame-generation library is injected, VR switches on, and the player drops into first person. Nayr confirms 6DOF in the interview — "you can see the 6 degrees of freedom" — while calling it still a little janky.

Nayr's account of how first person exists at all is a claim worth separating from fact. He says Rockstar built a first-person mode and pulled it late, and that a community "six patch" repository re-enables those settings via a flag. Rockstar has not commented. What's shown on screen is footage of a first-person camera in VR; the backstory of why is his description.

The mod keeps DualShock input as the default, with a recenter shortcut (L1 + R1 + Triangle) and an optional "eyes on aim" mode where the gun follows where you look. The HUD and minimap render in view. There's a VR settings menu for sharpening, resolution, and depth, plus eye tracking — but Nayr is clear it's used for sharpening, not foveated rendering. Third-person camera whips in cars, fights, and vehicle animations flip the view out to third person, then back to first.

On performance, Nayr describes a 30 fps flat base. He says he enables a 40 fps unlock patch and that frame generation produces three generated frames per rendered frame, which he describes as reaching roughly 120. I'd treat the roughly 120 figure as his description of the pipeline, not a measured review — and it comes with caveats he states himself: head movement ignores the generated frames, while moving objects smear because the generator leans on the game's motion vectors. Render resolution settles at 1290p with a Pro eye resolution of 1.4x; he says it should run on a base PS5 at 1080 or 720.

The artifacts are not subtle. Stereo edges show a configurable mirror or blur outline; a black bounding box tracks the edge of the field of view with a slight delay (fadable); chain-link fences look bad. Dense glass towers push ray-traced reflections and stutter; explosions crater the frame rate. Weather, oddly, costs nothing — Nayr toggles thunderstorms live with no hit.

## The wider GTA 6 modding scene

Nayr's VR work is one branch of a larger effort. There is still no PC version of GTA 6 — Rockstar hasn't dated Windows — so the scene isn't emulating a shipped game but working from leaked and decrypted console builds. Take-Two's own DMCA notices state that "unauthorized third parties have unlawfully obtained and distributed online proprietary Xbox and PlayStation 5 builds" from around 20 November, and because consoles and PCs share x86-64 hardware, teams recompile those binaries into Windows executables.

Take-Two has answered with a DMCA campaign. There are 22 GitHub notices filed 24 November, 1 December, and 3 December, covering roughly 3,007, 7,857, and 3,028 repositories — about 13,900 by GitHub's counts, overlapping and not deduplicated; press says "more than 10,000." The reported 180,000-member "Leonida" Discord was shut down in late November.

The scene splits into tiers. **Released:** unofficial PC-port builds (ReVIctory, AMD-only at first; the "Whiplash" test; forks like Victory, Vice-Tay, ScarlettPort, TuxBox), a "Leonida" mod menu (v0.4 beta), and a jailbreak-side PS5 60 fps patch that reporting says adds only a few frames while pushing temperatures hard. **In progress:** NVIDIA, macOS, and Linux ports, a polished launcher, Nayr's PSVR2 mod, and the community "six patch" re-enabling first-person settings Nayr says Rockstar cut. **Rumored:** PS5-emulator footage, verified 6DOF, and 120 fps on a jailbroken Pro — none independently shown; Decrypt warns most are fake.

GTA V's mod ecosystem is the template, and GTA 6's PC absence is the kind of vacuum that pulls in a mod scene — the same gap Nayr's headset demo fills. The risks are concrete: PSN account and console bans on jailbroken hardware, a firmware wall (retail GTA 6 needs 14.23; the jailbreak ceiling is 13.60), and Take-Two's active takedowns on every build and patch.

## The demand behind the demo

The reason a jailbroken-console VR demo draws six-figure views is the demand underneath. Take-Two's 20 November [release](https://www.take2games.com/ir/news/grand-theft-auto-vi-shatters-entertainment-box-office-records) states GTA 6 sold 32.5 million units pre-release and $3.79 billion in day-one retail sales — the company's estimate of worldwide spend through 19 November, far above GTA V's 2013 launch-day record of $815.7 million. Sony added on 24 November that more than 39 million PS5 players logged 683 million hours in three days (roughly 17.4 each), and the game sits at Metacritic 99.

Everything past day one is an estimate I'd keep labelled. Alinea Analytics has estimated roughly 53 million units and $4.7 billion in the first week, plus $5 billion-plus by 3 December; Sensor Tower about 55 million units and $4.81 billion by 30 Nov. No official post-launch total exists; Take-Two's next earnings call is February 2027. These are analyst models, not audited numbers.

The build matches the launch. Bloomberg's Jason Schreier [reported](https://www.bloomberg.com/news/articles/2026-10-14/the-making-of-grand-theft-auto-vi) preliminary work in 2014, pre-production from 2015, and full production from roughly 2018 — about 12 years from concept to release, 6 to 8 in full production. Rockstar headcount grew from 2,441 (2018) to 4,711 (2026). On cost there is no confirmed budget: Rockstar denied the $1.5 billion rumor, Schreier calls it "the most expensive game ever created," and industry estimates top $1 billion. Treat any dollar figure as reported, not confirmed.

One correction: GTA 6 is not the best-selling game of all time. At an estimated 55 million units it's a fraction of Minecraft's 425 million-plus and about a quarter of GTA V's roughly 235 million. It's one of the biggest launches by revenue ever — not the all-time unit leader. That demand is exactly why the modding scene and the PSVR2 demo matter: tens of millions of players, a 30 fps console cap, and no official VR path or PC date leave a gap only the community is chasing.

## Why it matters, and why it doesn't yet

GTA 6 shipped November 19, 2026 on PS5 and Xbox Series only: 30 fps, no VR mode, Windows version still TBA. There is no Rockstar VR path and no Sony-sanctioned way to push a flat game into a headset. Nayr's work is a jailbreak-side mod built on foundations the PS5 homebrew scene has laid over recent months — remarkable precisely because it isn't supposed to be possible on a 30 fps console game.

That same origin is why it stays a prototype. The release plan is an ELF payload pointed at a payload manager; nothing is out. Nayr expects the community to patch in Move controllers and body tracking after release, and to resolve the patch conflicts that currently make different mods fight over the same memory space. Take-Two, meanwhile, is running a DMCA campaign against GTA 6 PC-port projects, and a jailbroken console carries PSN and account risk.

So the demo is genuine as a claim, it is technically striking, and it is not in anyone's hands. The line between "running on a PSVR2" and "available" is the entire story here. I'd wait for the ELF payload and a second test before calling it playable.
