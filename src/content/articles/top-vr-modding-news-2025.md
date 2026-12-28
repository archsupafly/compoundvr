---
title: "Top VR Modding News of 2025: The Year the Hardware Race Restarted"
description: "Valve announced the Steam Frame, Nvidia reset the GPU ladder, and the platform holders finally answered what the flat-to-VR scene had been proving for years."
pubDate: 2025-12-15
lastUpdated: 2025-12-15
author: Ian
category: news
heroImage: /images/articles/top-vr-modding-news-2025-hero.jpg
tags: ['2025', 'vr-modding', 'steam-frame', 'uevr', 'news']
relatedPages:
  - id: rtx-50-series-vr-guide
    kind: article
    note: "Our tier-by-tier VR guide to the RTX 50 series."
  - id: top-vr-modding-news-2024
    kind: article
    note: "The 2024 edition of the VR modding news roundup."
  - id: rtx-40-series-vr-guide
    kind: article
    note: "The previous Nvidia generation's VR performance guide."
---

2024 made the modding scene look like a supplier. Flat2VR had money, a studio name, and a playtest Discord; UEVR had a full year of turning the Unreal Engine catalog into something you could walk around in; Sony had opened PSVR2 to PC. If you only watched the modding channels, it felt like flat-to-VR had become the story of the decade.

I don't think that's what 2025 was. The platform holders watched the same interest and answered with hardware. Valve announced the Steam Frame on November 12, 2025, alongside a second-generation Steam Machine, with the first credible open PC-VR platform since the Index. Nvidia reset the GPU ladder in January. Samsung gave Android XR its first physical headset, Apple refreshed Vision Pro with the M5, and Meta spent Connect talking about display glasses and a neural wristband instead of another Quest. That's a race restarting.

The modding side didn't stop — UEVR, REFramework, Luke Ross's R.E.A.L. mods, Flat2VR Studios, and the source-port crowd all kept working through the year — but the loudest headlines came from the hardware column, and I think that's the point. When the people who own the platforms start building toward the thing modders spent years proving people want, modding stops being a workaround and becomes the stable layer underneath the PC catalog.

## 1. Valve Announced the Steam Frame and Restarted the Open-Platform Argument

November 12, 2025 is the date I'll remember from this year. That's when Valve announced the Steam Frame alongside a second-generation Steam Machine as part of a new Steam hardware lineup, targeting early 2026 with no price attached. Valve said it expected the Frame to be cheaper than the Index. Trademark filings for the name had surfaced in September, and the old Deckard codename finally had a product on it — the controllers carried the internal name Roy.

The spec sheet matters less to me than the software stack. Snapdragon 8 Gen 3, 16 GB of LPDDR5X, 2160×2160 LCD per eye at 72–144 Hz (144 Hz experimental), 110° field of view, pancake lenses, eye tracking, Wi-Fi 7 with a bundled Wi-Fi 6E PC-link adapter, 440 grams with the strap. Eye tracking drives foveated rendering and encoder-level foveated streaming over Steam Link. It runs SteamOS, SteamVR, and Proton with FEX for x86-to-ARM translation, plus Lepton, a Waydroid fork providing an AOSP runtime and APK sideloading, alongside a KDE Plasma desktop mode and "Great on Frame" compatibility labels.

For flat-to-VR modding, the streaming path is the part I care about. UEVR and REFramework want a PC VR runtime and a desktop GPU doing the rendering; a standalone ARM box running translated binaries is a different proposition. Eye-tracked foveated streaming over that dedicated Wi-Fi 6E link is exactly what could make high-resolution modded games tolerable wirelessly, because bandwidth and compression have always fought each other there. Proton and FEX open a door for translated PC games, and Lepton opens another for Android apps, but neither is a one-click path for a Windows injector. Valve named no price in 2025, only the expectation that the Frame would undercut the Index.

## 2. Nvidia Reset the GPU Ladder in January

On January 6, 2025, at CES, Nvidia announced the RTX 50 series; the RTX 5070, 5080, and 5090 went on sale January 30. Blackwell, TSMC 4N, up to 21,760 CUDA cores, up to 32 GB of GDDR7, PCIe 5.0, DisplayPort 2.1b. The pricing is what made me sit up. The 5090 cost $1,999, the 5080 $999, and the 5070 $549. The 5090 is $400 more than the 4090's $1,599 MSRP and draws 125 W more than the 4090's rated 450 W. Our [RTX 50-Series VR Performance Guide](/articles/rtx-50-series-vr-guide/) breaks the full lineup down card by card for VR.

For modded VR, that 32 GB VRAM ceiling is the headline. I've spent enough time fighting VRAM limits on heavily modded flat games pushed into stereo rendering to know memory is usually the wall you hit before raw compute. A card with 32 GB of GDDR7 doesn't fix every stutter and doesn't make a badly optimized UE5 title run well, but it moves the wall. The 5080 at $999 held its price against the 4080 Super a year earlier, which is about as much generosity as I expect from this market.

The launch itself was ugly. The 5090, 5080, and 5070 Ti had severe availability issues and sold well above MSRP, and reviewers shredded the DLSS 4 Multi Frame Generation marketing. The claim of "RTX 4090 performance at $549" for the 5070 was called false because it leaned on upscaling and Multi Frame Generation; reviewers also raised image-quality and input-latency concerns and pointed out that frame generation cannot make an unplayable game playable or fix latency. That criticism lands hard in VR, where latency isn't an abstract benchmark number. I'd take the extra VRAM and leave the marketing at the door.

## 3. The Memory Shortage Turned Hardware Back Into a Luxury by December

The other half of the GPU story arrived at the end of 2025, and it wasn't a product launch. Pricing issues returned in the final months of the year because of the ongoing memory supply shortage. Nvidia opened 2025 by promising a new generation of cards and closed it with availability and pricing pressure creeping back in.

That matters to flat-to-VR modding in a way spec sheets don't. Modded VR is the most VRAM-hungry way to play a modern PC game, because you're rendering two views, often at high resolution, with assets that were never designed for the overhead. A market where high-memory cards are scarce and overpriced makes the cheapest path into modded VR more expensive, not less. Valve's November announcement named no price for the Steam Frame and said nothing about how memory costs might move its expected sub-Index pricing. I'm not going to forecast a price nobody announced. What I will say is that 2025 gave the PC VR crowd more reasons to want a capable GPU and a fresh headset at the same moment supply tightened, and that tension follows the hardware into 2026.

## 4. UEVR Kept Doing the Heavy Lifting, With an Engine Ceiling

Praydog's UEVR stayed the workhorse of flat-to-VR in 2025, and the README makes clear why it has held that position. It's a Universal Unreal Engine VR Mod for UE 4.8 through 5.4, with full 6DOF head movement, native UE4 and UE5 stereo rendering, OpenVR and OpenXR runtimes, automatic 3D UI projection, per-game configurations, a C++ plugin system, Blueprint support, and an in-game menu bound to Insert or L3+R3. Three rendering modes — Native Stereo, Synchronized Sequential, and Alternating/AFR — let you trade image quality against performance on games that never expected a stereo pass. Our [UEVR guide](/articles/uevr-guide/) walks through the setup.

The practical advice hasn't changed much, and I still check it every time a new game lands: install the .NET 6.0 SDK, disable HDR, disable DLSS Frame Generation, and consider turning off Hardware Accelerated GPU Scheduling. Those aren't optional niceties. Frame generation and VR injection fight over the same frame pipeline, and HDR tends to break the stereo pass.

The documented engine range stops at 5.4. That's the ceiling I keep running into. Any 2025 Unreal release built on a newer engine version sits outside that supported range, which is why the community's energy went into per-game configuration work rather than a brand-new universal injector. The 2025 YouTube guide wave tells the same story — setup walkthroughs for specific titles like Oblivion Remastered and Trepang 2, plus roundups of the year's best mods, rather than a single magic tool. UEVR didn't need to reinvent itself this year; it needed to keep up with individual games, and the community profile packs around the Flat2VR Discord did that work.

## 5. The Rest of the Modding Stack Consolidated Instead of Exploding

The other established tools kept their lanes in 2025, and that consistency is worth saying out loud in a year full of platform noise. [REFramework](/articles/reframework-vr-guide/) remains the scripting framework behind VR support for RE Engine titles — the Resident Evil 2, 3, and 4 remakes, Resident Evil 7 and 8, and Monster Hunter Rise. [Luke Ross's R.E.A.L. VR mods](/articles/luke-ross-real-vr-guide/) cover the big non-Unreal, non-RE Engine single-player catalog through a Patreon subscription, using Alternate Eye Rendering to get stereo out of games like Cyberpunk 2077, Red Dead Redemption 2, GTA V, Elden Ring, Hogwarts Legacy, Horizon Zero Dawn, Ghost of Tsushima, Assassin's Creed Mirage, and Star Wars Jedi: Survivor. The trade-off has always been the gamepad: R.E.A.L. is built around controller input, so you're not getting native motion controls, and I've never thought that was a dealbreaker for a game designed for a pad in the first place.

On the official and source-port sides, [Flat2VR Studios](/articles/flat2vr-studios/) grew out of the Flat2VR community with licensed VR releases and announced projects like Wrath: Aeon of Ruin VR and Turbo Overkill VR on top of its first release, Trombone Champ: Unflattened. Team Beef kept the source-port lane alive with standalone Quest ports of classics like Doom 3, Half-Life, Return to Castle Wolfenstein, Quake 4, Prey, Star Wars Jedi Outcast and Jedi Academy, and Tomb Raider. The [Unity injectors](/articles/uuvr-guide/) and emulator VR projects filled in another slice of the catalog.

I don't think any of that suggests a quiet year. It suggests a mature one, with no 2025 successor to UEVR, no universal breakthrough, and no dramatic collapse either. When hardware makers start building products aimed at the audience these tools served first, a working, well-understood stack has practical value.

## 6. Samsung Gave Android XR a Real Headset, With No Modding Path Yet

Google announced Android XR in December 2024, and 2025 was the year Samsung put hardware behind it with the Galaxy XR on Qualcomm's Snapdragon XR2+ Gen 2 platform. That's a significant change from Android XR as a press release: a shipping headset from a hardware maker, with Google's platform and Qualcomm's silicon behind it. For anyone tired of Horizon OS as the only serious ecosystem in standalone VR, that competition is healthy.

For flat-to-VR modding, though, I don't see a path yet, and I'm not going to manufacture one. The injectors I actually use — UEVR, REFramework, Luke Ross's R.E.A.L. builds — are Windows PC tools that expect a desktop GPU and a PC VR runtime. A standalone Android XR headset is a different machine with a different runtime, and nothing in this year's announcements gives the modding community a supported way to run those injectors on it. Sideloading an Android app is not the same thing as injecting stereo into a PC game.

That's why I see Galaxy XR as a hardware headline rather than a modding headline in 2025. It's a platform bet worth watching, but if you're buying a headset to play flat PC games in VR, the Android XR column doesn't buy you anything today.

## 7. Meta Connect Skipped the Quest and Bet on Glasses

Meta's Connect 2025 was the strangest entry in this year's hardware column. No new Quest headset. Instead, Meta put its weight behind Ray-Ban Display glasses and a Neural Band wristband — display glasses and a muscle-signal input device, aimed at what you wear all day rather than what you strap on for a session. Meta has also spent the last couple of years opening Horizon OS to third-party hardware partners, so skipping a Quest generation reads less like abandoning VR and more like a bet on where Meta thinks the next mass-market device lives.

The standalone baseline for modding in 2025 is still the Quest 3 and Quest 3S, the $499 and $299 pair that gives the PC-VR crowd a cheap wireless link target. Meta didn't refresh that ladder this year. For someone who cares about flat-to-VR injection on PC, Connect 2025 offered no new native hardware and no new modding surface; the consumer-electronics announcements pointed at a completely different use case.

I'd rather see Meta spend a cycle making sideloading and PC streaming less painful on the headsets it already sells than chase wristbands. But I understand the logic: the headset race is no longer the only race, and 2025 is when Meta stopped pretending otherwise.

## 8. Apple Refreshed Vision Pro With the M5, Without Fixing the Modding Problem

Apple's M5 Vision Pro refresh landed in 2025. The M2 launch model came out without tracked controllers, and that omission is still the single biggest reason Vision Pro has never been part of the flat-to-VR conversation. A chip upgrade changes how fast the existing experience runs; it doesn't create a controller, a PC VR runtime, or a supported injection path.

That's the honest read on the M5 refresh from a modding perspective. Apple's headset is a capable spatial computing device with a flat-screen app ecosystem, and I'm not going to pretend the M5 doesn't make it a better version of what it already is. It's also not a machine where I can load UEVR, run REFramework, or hook a Luke Ross build. If you want to play flat PC games in VR, the M5 chip isn't the thing standing between you and that catalog — the platform design is.

Put it next to the Steam Frame announcement and the contrast is stark. Valve described a headset built around SteamVR, Proton, and sideloading; Apple shipped a faster version of a closed system. Both are hardware stories from 2025, and only one of them is pointed at the people reading this roundup.

## 9. PSVR2 and PC VR Stayed the Quiet Constant

While the platform holders made noise, PSVR2 kept its position as the secondary PC headset. Sony's official PC adapter arrived in August 2024, and by 2025 the [PC adapter guide](/articles/psvr2-pc-adapter-guide/) had become part of the standard infrastructure for anyone with a PS5 and a gaming PC. Nothing in 2025 changed that arrangement, which is its own kind of news. A year of hardware announcements left one of the more interesting PC VR options exactly where it was.

The value proposition has only gotten more straightforward with time. If you already own a PSVR2, the PC adapter turns it into a high-resolution PC VR headset with eye tracking and haptics without buying a second face-mounted device. For modded games, that matters more than any spec bump, because the expensive part of this hobby is the headset plus the GPU, and PSVR2 lets you avoid the first purchase.

The wider market around it kept fragmenting in sensible ways. Quest 3 and Quest 3S remained the cheap standalone-and-link baseline, PC-specific headsets like Bigscreen Beyond 2, Pimax Crystal Super, Shiftall MeganeX, and Somnium VR1 served the high-end crowd, and modded games ran across that spread through SteamVR, OpenXR, and Virtual Desktop or Steam Link. Unity injectors, source ports, and emulator projects kept filling the gaps below the big commercial tools. No single headline in that lane in 2025, just a broader catalog and a more dependable stack.

## What 2026 Inherits

The modding scene spent years proving there's an audience for playing flat PC games in VR, and in 2025 the platform holders finally answered with products aimed at that audience — Valve with an open SteamOS headset and foveated wireless PC streaming, Nvidia with a GPU generation that pushed VRAM to 32 GB, Samsung and Google with Android XR, Apple with an M5 refresh, Meta with a pivot to glasses. The hardware race restarted, and the tools that carried the catalog through 2024 are still standing underneath it.

What 2026 inherits is a good problem: more platforms competing for the same enthusiast, and a modding stack that works on PC today but has no clear path onto the new standalone ARM and Android XR devices. Steam Frame's early-2026 target, Proton and FEX compatibility, Lepton sideloading, and eye-tracked streaming are the parts I'll be watching first, alongside whether memory pricing makes high-VRAM GPUs attainable again. Modding is the stable layer that makes the PC catalog worth bringing along to whatever wins the next round.
