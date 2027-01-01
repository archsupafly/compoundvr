---
title: "Best Dolphin VR Games: GameCube and Wii Classics in VR"
description: "The best GameCube and Wii games for Dolphin VR, ranked by camera control, motion pointing, and comfort — with the builds, settings, and skips that actually matter in December 2026."
pubDate: 2026-12-31
lastUpdated: 2026-12-31
author: Ian
category: comparison
listicle: true
heroImage: /images/articles/best-dolphin-vr-games-hero.jpg
tags:
  - dolphin-vr
  - gamecube
  - wii
  - emulation
  - pcvr
  - quest
  - ranking
relatedPages:
  - id: dolphin-vr
    kind: article
    note: "How the original Dolphin VR fork works and where it stands."
  - id: metroid-prime
    kind: game
    note: "The first-person case for GameCube's bounty hunter in a headset."
  - id: zelda-wind-waker
    kind: game
    note: "Cel-shaded sailing and the first-person VR camera."
  - id: best-2000s-games-vr
    kind: article
    note: "Where GameCube-era picks sit among broader 2000s VR mods."
---

I have a soft spot for old Nintendo discs in a headset, because the best of them were built around cameras and aiming that translate to stereo better than plenty of modern flat releases. Dolphin VR is the odd one out in retro VR: a custom fork of the GameCube and Wii emulator that renders per eye with head tracking, and on Wii titles, motion pointing. Mainline Dolphin's stable 2609b from November 2026 still has no VR support.

Forget the old "Dolphin VR 5" download as a going concern. That Windows x64 fork's 2018 config packs targeted a consistent 60 fps on a GTX 980 or RTX 2080 with an HTC Vive on Direct3D 11, with dolphinvr.wordpress.com as its configs site; a small tinkering community is what remains of that culture. The live option in December 2026 is the OpenXR family: iChris4/dolphinXR, created April 2026 and pushed December 27, whose releases call the product DolphinVR Redux, plus Nobbie248/PrimedGun, a Dolphin ReduX-based build for Metroid Prime last pushed December 3. The naming is a mess — dolphinXR, DolphinVR Redux, Dolphin XR — but it points to a living project.

## The old fork is history; the OpenXR forks are the ones to download

What Dolphin VR does that flat Dolphin cannot is render two camera views for two eyes, then move the view with your head instead of locking it to a virtual television. On Wii titles it can also turn tracked-controller input into absolute pointer aiming. Per-game INI settings are where the craft lives: camera behavior, scale, HUD depth, culling, and first-person overrides are set title by title, and the Redux profile repo drops GameSettingsVR .ini files into your Dolphin user folder so they auto-apply on launch. That is why I judge these games individually rather than as one compatibility tickbox.

Classic Dolphin VR was a PCVR exercise: Windows plus an Oculus or SteamVR headset, or PCVR streamed to a Quest over Link or Virtual Desktop. Redux now ships a standalone Android build for Quest 2, 3, 3S, and Pro running natively on Vulkan or OpenGL ES with OpenXR controllers; Windows takes any OpenXR runtime, Linux needs Vulkan plus Monado or SteamVR, and macOS gets no VR. You still supply your own GameCube and Wii dumps. My ranking rule is narrow. A camera I can inspect without the engine fighting me, aiming or movement that benefits from 6DOF or Wii pointing, and a comfort cost low enough to finish a session.

## A decent setup takes configuration, not a miracle driver

I start with DolphinVR Redux v0.6.6, released December 25, 2026: a VR game library grid on PC, a redesigned controller mapper, Valve Index squeeze and trackpad support, Dolphin stats and RetroAchievements in-headset, and a first-person Mario Kart Wii cockpit across every version and mod. Windows runs D3D11, D3D12, Vulkan, or OpenGL through any OpenXR runtime; Quest owners install the standalone flavor and skip the PC. Click the left thumbstick for the in-game VR menu and put the GameSettingsVR profiles in your Dolphin user folder. A GameCube USB adapter, a DolphinBar for a physical Wii Remote, or a general PC controller covers input, with absolute Wii pointer aiming and the Wii MotionPlus gyro fix from v0.4. Version 0.6 added frame interpolation so 30 and 60 fps games put a fresh image at 72, 90, or 120 Hz; v0.6.5 improved absolute pointer behavior and added an Issue Report tool. On Quest, Smart Foveation EFB buys headroom — Redux's v0.5 notes claim Galaxy going from 42 to 60 fps and Sunshine from 49 to 60 fps at native resolution with it, developer self-reported rather than an independent benchmark.

Runtime choice is where the two live projects disagree. PrimedGun's README says Meta's own OpenXR environment is not recommended and points to SteamVR or Virtual Desktop; the dolphinXR README lists Oculus/Meta Link among supported runtimes. Those are different scopes, so I treat Meta Link as workable for Redux and avoid it for PrimedGun. PrimedGun also wants Metroid Prime NTSC Revision 0 (1.0), a 120 Hz HMD for a 60 fps game, or D3D12 with ASW and motion smoothing off if you cannot hit 120 Hz, plus no roomscale and an in-game exit so shader caches get written. Its one-click height and cannon calibration, in-headset settings, and HMD directional audio cut the fiddling. Bring your own dumps and BIOS; none of these forks ship Nintendo's data.

## Ranked by how little the headset fights the game

## #1: Metroid Prime

![Metroid Prime](/images/games/metroid-prime-vr-hero.jpg)

<div class="rank-meta">2026 · PrimedGun VR Build</div>

This is why the fork exists, and the only entry where the first-person camera is native grammar instead of an adaptation. PrimedGun rebuilds Metroid Prime around full directional movement, a modern VR control scheme, visor head tracking with hand gesture input, improved gun targeting and grapple, and 6DOF arm cannon tracking, with one-click height and cannon calibration, left-handed support, an in-headset settings menu, and HMD directional audio. Redux v0.5 makes the arm cannon follow your controller in the Prime games too. The comfort cost is the lowest here: a sealed suit, walking pace, a weapon where your hand expects it. The catches are specific — NTSC Revision 0 (1.0), no roomscale, a 120 Hz HMD or D3D12 with ASW and motion smoothing off, and stay off Meta's OpenXR runtime. Get those right and nothing else comes close.

[Read the full Metroid Prime review](/games/metroid-prime)

## #2: The Legend of Zelda: The Wind Waker

![The Legend of Zelda: The Wind Waker](/images/games/zelda-wind-waker-vr-hero.jpg)

<div class="rank-meta">2026 · DolphinVR Redux</div>

Wind Waker takes second place by turning a cel-shaded third-person adventure into something you can lean into; Redux v0.5 explicitly adds first-person VR support for it. The Great Sea is the argument. Looking over the rail of the King of Red Lions and scanning the horizon with your head makes the ocean feel like distance rather than a loading screen between islands, and the flat palette hides shader and lighting awkwardness that hits more realistic GameCube titles. I keep the per-game profile loaded, watch HUD depth, and stay seated for long sailing stretches, because older Dolphin VR configs were notorious for culling pop-in when you looked where the flat camera did not expect. That legacy is a caveat.

[Read the full The Legend of Zelda: The Wind Waker review](/games/zelda-wind-waker)

## #3: Super Mario Galaxy

![Super Mario Galaxy](/images/games/super-mario-galaxy-vr-hero.jpg)

<div class="rank-meta">2026 · DolphinVR Redux</div>

Galaxy is the highest-risk entry I rank this highly, because its best moments are also the ones most likely to make me reach for a chair. Redux's v0.5 Quest work called out Galaxy, with developer-reported 60 fps at native resolution using Smart Foveation EFB, and MCassador/SuperMarioGalaxy2-VR from October 2026 builds a first-person Galaxy 2 view with body, arms, gloves, three cameras, and an in-headset menu. The payoff is scale. Small planets you orbit with a camera you can actually turn make the platforming physical. The danger is the same thing — orbiting cameras and gravity shifts that redefine down while you are moving. Short seated sessions and the Redux profile, not standing and thrashing.

[Read the full Super Mario Galaxy review](/games/super-mario-galaxy)

## #4: The Legend of Zelda: Twilight Princess

![The Legend of Zelda: Twilight Princess](/images/games/the-legend-of-zelda-twilight-princess-vr-hero.jpg)

<div class="rank-meta">2026 · DolphinVR Redux</div>

Twilight Princess is the steadier Zelda pick, with first-person VR support added in Redux v0.5 alongside Wind Waker, Wii Sports, and Shadow the Hedgehog. Where Wind Waker sells open horizons, this one sells weight: dungeons, corridors, and sword-and-shield combat gain genuine depth when the camera sits where your eyes are, and the slower pace gives your stomach far less to argue with than Galaxy's planet-hopping. The v0.4 Wii MotionPlus gyro fix matters if you point a Wii Remote instead of using a GameCube pad through a USB adapter, and Redux's controller mapper lets you settle on a scheme before entering a dungeon. I keep the per-game profile active and watch HUD placement and draw-distance pop. Less VR payoff than Wind Waker, but you can finish it without fighting the controls.

[Read the full The Legend of Zelda: Twilight Princess review](/games/the-legend-of-zelda-twilight-princess)

## #5: Star Wars Rogue Squadron II: Rogue Leader

![Star Wars Rogue Squadron II: Rogue Leader](/images/games/star-wars-rogue-squadron-ii-rogue-leader-vr-hero.jpg)

<div class="rank-meta">2026 · DolphinVR Redux</div>

Rogue Leader gets a new or reworked profile in Redux v0.6.5, and it belongs here because a cockpit gives a VR camera a physical anchor. The console game already frames you inside an X-wing or snowspeeder, so banking around trenches and TIE formations has a frame of reference instead of floating in open space. I fly it with a standard gamepad mapped through Redux, firmly seated: the speed is the thrill and also why it sits at five. Fast rolling terrain and low-altitude runs are where stereo depth and inner-ear tolerance part company, so this means short deliberate runs, not a marathon. If cockpits make you queasy, no profile will save you here.

[Read the full Star Wars Rogue Squadron II: Rogue Leader review](/games/star-wars-rogue-squadron-ii-rogue-leader)

## #6: Super Smash Bros. Melee

![Super Smash Bros. Melee](/images/games/super-smash-bros-melee-vr-hero.jpg)

<div class="rank-meta">2026 · DolphinVR Redux</div>

Melee has a VR profile in Redux v0.6, and I am not going to pretend that makes it a good VR game. It is here because the fork shipped a profile, not because the design wants a headset: the side-on camera is locked to a flat fight plane, damage percentages and stock icons are pure 2D UI, and the speed puts motion where stereoscopic displays are least forgiving. A GameCube controller through a USB adapter is the only input I would consider, and frame interpolation keeps the picture matched to headset refresh without changing the game. For a few rounds with friends, sure. As a reason to boot Redux, no.

[Read the full Super Smash Bros Melee review](/games/super-smash-bros-melee)

## Speed and flat UI are where the illusion breaks

F-Zero GX is the first title I would skip: high-speed racing with a tight track camera is intense in stereo and an easy way to end a session early, and no INI tweak makes that comfortable. Past it, I am wary of fixed camera angles, flat menus, and heavy 2D overlays — the failures that dogged the old Dolphin VR builds, where geometry culled for a flat camera vanishes when you look around, LOD pops early, HUD elements sit at the wrong depth or only show in one eye, and shaders break at the seams. 2022 reports of allocation errors on the old Windows fork show how much of that era was configuration archaeology.

Even games with real profiles deserve a short leash. Redux has shipped profiles for Sonic Adventure DX, Sonic Adventure 2: Battle, Sonic Heroes, Skies of Arcadia Legends, Wii Sports Resort, Super Monkey Ball 1 and 2, Beyond Good & Evil, Luigi's Mansion, Wario World, Resident Evil Code: Veronica X, and ATV Quad Power Racing 2, plus first-person modes for Wii Sports and Shadow the Hedgehog, true pose reading for Skyward Sword, and gun and sword tracking for Red Steel 1 and 2. A profile is a starting point: a 2025 report on Dolphin XR's Trauma Center: Second Opinion flagged a minor controller rotation issue. Start with a camera that already agrees with you and treat everything else as an experiment you can quit.

## Native ports and flat emulation still have a place

Purpose-built routes beat a fork for some classics. GoldenEye has GEVR, a from-source OpenXR beta; a Sonic Adventure VR mod drew serious community attention in July 2026; CitraVR handles 3DS on Quest, and Redux itself added Wii64 profiles for N64 games in v0.6.5. When VR translation asks too much, mainline Dolphin is right there at stable 2609b from November 2026, with a GameCube USB adapter, DolphinBar, and D3D 11.1, OpenGL 4.4, or Vulkan — no culling or HUD-depth headaches.

That is the maintenance picture too. The old Dolphin VR 5 fork is a historical artifact whose configs stopped landing years ago. Its successor is actively developed, pushed in late December 2026, and unusually broad for an AI-assisted community project, but it has no independent performance benchmarks, its Quest frame-rate numbers are developer self-reported, and even the name is unsettled across its own repositories. If you want one GameCube classic that earns a headset, install Redux or PrimedGun, feed it a legal NTSC Rev 0 copy of Metroid Prime, set the refresh and runtime the build asks for, and see why people keep coming back to this odd corner of VR. If you want the whole Nintendo catalog in 6DOF with studio-grade polish, no emulator fork is there yet.
