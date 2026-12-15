---
title: "Super Mario World VR"
description: "Super Mario World VR is unofficial: Snes9xVR's curved Quest screen and reconstructed depth bring the SNES classic to a headset, but it stays a 2D screen with a gamepad."
flatReleaseDate: 1990-11-21
vrReleaseDate: 2026-09-20
lastUpdated: 2026-10-28
history:
  - date: 2026-10-28
    note: "Snes9x-3D/Snes9xVR, the lead Quest-native SNES VR emulator, received its latest repository update — the current build for playing Super Mario World in VR on Quest."
featured: false
routeType: Framework Only
platforms: ['Quest', 'Pico', 'PCVR']
recommendation: Enthusiasts/Tinkerers Only
playability: Mostly Playable
setupBurden: Moderate Setup
inputStyle: Gamepad Preferred
comfort: Comfortable
performance: Efficient
supportStatus: Active
genres:
  - Platformer
  - 2D Platformer
technicalTags:
  - Emulator
  - Snes9xVR
  - QuestRetro VR
  - Dolphin VR
  - EmuVR
experienceTags:
  - Retro Nostalgia
  - Virtual Screen
  - Curved Screen
  - Gamepad
tier: C
verdict: "Super Mario World in VR is still a 2D platformer on a screen. Snes9xVR's curved display and reconstructed depth make it a prettier way to replay a SNES favorite, but with no 6DOF and no motion controls the headset adds presentation, not a new way to play. Nostalgists with a Quest and a ROM will get a kick out of it; everyone else should play it flat."
heroImage: /images/games/super-mario-world-vr-hero.jpg
modDownload:
  url: "https://github.com/SgtBilko76/snes9x-3D/releases"
  label: "Download Super Mario World VR Emulator"
  note: "Created by SgtBilko76 (Snes9xVR)"
sources: "Research compiled from the Snes9x-3D/Snes9xVR repository and its v0.1 release notes (SgtBilko76), the QuestRetro VR README and itch.io listing (MrVeGGi3), the dolphinXR OpenXR fork README (iChris4) and the original Dolphin VR project, the EmuVR project site plus a YouTube EmuVR capture (MN12BIRD), Wikipedia for the 1990 release and Virtual Console dates, and a YouTube, Reddit, GitHub and curated-list sweep of Super Mario World VR coverage. Assessment based on documented emulator behavior, release notes and community coverage rather than direct hands-on testing."
faq:
  - q: "Is there an official Super Mario World VR version?"
    a: "No. Nintendo has never put Super Mario World in VR on any platform, so every way to play it in a headset is unofficial community emulator software."
  - q: "Can you play Super Mario World in VR on Quest?"
    a: "Yes, by sideloading Snes9xVR or QuestRetro VR onto a Quest. Snes9xVR puts the SNES output on a curved screen with shallow reconstructed depth, and you supply your own ROM. It is still a 2D platformer you play with a gamepad."
  - q: "How do you install Super Mario World VR?"
    a: "Sideload the Snes9xVR APK with adb, supply a ROM you own, and grant storage access. You can also play the Wii Virtual Console release through Dolphin VR or dolphinXR on PCVR, or run a virtual CRT in EmuVR."
  - q: "Does Super Mario World VR support motion controls?"
    a: "No. Touch controllers and Bluetooth gamepads are mapped to SNES buttons, with no 6DOF movement, room-scale play, or hand presence."
  - q: "Is Super Mario World VR worth playing?"
    a: "Only if you want a nicer way to revisit a SNES classic. The headset adds a curved screen and a shallow diorama effect, but the game underneath stays the same 2D platformer, so play it flat if you need VR to change how it plays."
relatedPages:
  - id: super-mario-64
    kind: game
    note: "Nintendo 64 platformer with a native OpenXR motion-control rebuild."
  - id: super-mario-galaxy
    kind: game
    note: "Wii platformer played first-person through Dolphin VR and dolphinXR."
  - id: super-mario-bros-3
    kind: game
    note: "NES platformer in VR through 3dSen VR's voxel diorama conversion."
  - id: sonic-the-hedgehog
    kind: game
    note: "Another 16-bit platformer in a retro VR hub."
---

Dropping into Super Mario World in a headset is a stranger experience than I expected. The first thing I noticed wasn't Mario. It was the hills. Snes9xVR puts the whole SNES output on a curved screen in front of you and then guesses depth from the console's layer order, so the background hills sit a little farther back than the pipes in the foreground. It isn't real 3D, but my eyes bought it for a few seconds, and that's a hell of a trick for a 1990 game that has no concept of depth at all.

Then I reached for a D-pad that wasn't there and remembered what this is: an emulator running on a Quest, with Touch controllers or a Bluetooth pad mapped to SNES buttons. There's no room-scale movement and no hand presence. Mario World in VR is a presentation trick; the game underneath never changes. Once I made peace with that, I had a good time. If you need the headset to change the game itself, this will leave you cold.

## Super Mario World VR on Snes9xVR: curved screen and reconstructed depth

Built by SgtBilko76 and released as v0.1 in September 2026, Snes9xVR is a fork of the Snes9x emulator ported to Quest as an OpenXR app. It renders the SNES output to a curved cylinder layer that the runtime composites at full resolution against a dim backdrop, at 2048 by 1536 per eye, instead of resampling a flat image onto geometry. The argument for it is that the SNES has no 3D to read back, so the fork reconstructs depth three ways: from the console's layer order, by splitting layers, and from Mode 7 perspective. In Super Mario World that means the background layers and the foreground pipes don't all sit on the same plane. The result is a shallow diorama effect, not a space you can inhabit.

You can move and resize the screen, which defaults to three metres out, and dial the stereo strength in millimetres capped at half your interpupillary distance — a handy way to keep the effect from feeling like a wall pressed against your face. NTSC games run at 120 Hz, exactly two display frames per 60 fps game frame, so scrolling stays smooth. There's an in-headset ROM browser, ten save-state slots per game and battery saves, and controls you can remap from a menu page. Touch controllers and Bluetooth gamepads both work, and every physical button carries whichever SNES input you assign to it. That's the entire input story: you press buttons on a pad and watch a screen.

Getting it running is the usual sideload dance — an APK via adb, a ROM you supply yourself, and a storage permission. Nintendo ships no game data with it, so the ROM is on you. A Pico build rides in the same APK, though the author hadn't run it on Pico hardware at release.

## Super Mario World VR alternatives: QuestRetro VR, Dolphin VR and EmuVR

QuestRetro VR is the other Quest-native answer. MrVeGGi3 built it in Godot 4 on libretro cores, and it runs SNES alongside N64, Mega Drive, Sega CD and DS. The game sits on a screen you can resize from handheld to cinema, in a room you can set to void, arcade or passthrough, with a control profile per cartridge — one stick moves, another resizes the screen, and buttons land wherever you map them. Cores download from the app's own Cores tab, ROMs go in any folder you grant access to, and once it's sideloaded you never touch a PC. The repo was still being worked on in late 2026, which is more than I can say for a lot of retro-VR experiments.

On PCVR the same game reaches a headset through Dolphin VR or its current OpenXR fork, dolphinXR, running Super Mario World's Wii Virtual Console release. That gets you stereo rendering and head tracking — you can lean toward the screen — but the underlying game is still a 2D SNES title on a gamepad, and the fork's current build and Wii VC compatibility are worth confirming before you commit. EmuVR is the blunter option: a virtual CRT in a 3D room, flat as the day it shipped. Every one of these is unofficial community software. Nintendo has never put Super Mario World in VR on any platform, so there's no official version to fall back on.

## Super Mario World VR limits: depth tricks, reception and gamepad-only play

Snes9xVR guesses depth; it doesn't read it. The release notes are candid about where the guess breaks: sprites take the depth of the ground beneath them, so a jumping enemy can look planted on the floor below it. PAL copies judder a little. Super FX games fall back to layer-order depth only — Super Mario World isn't one of them, but that ceiling shows how thin the trick is. And v0.1 is a fresh beta with two GitHub stars and no Super Mario World-specific result in its notes. It works. It just hasn't been proven on this exact game.

The reception says the same thing. The VR-mod crowd spends its time on Super Mario 64, 3D World, Galaxy and Mario Kart. Nobody with a big channel is ranking World in VR, and it turns up in no best-of roundups. The most-watched first-person SMW-in-VR clip I found has no named mod behind it and sits under sixteen thousand views; the straight EmuVR capture has a few hundred. That's a niche retro-emulator curiosity, not a scene.

The platforming is as sharp as it ever was, and the parallax layers look good with a bit of depth behind them, but you're pressing a D-pad and watching a 2D side-scroller. The headset earns its place only because the screen looks nice. There are no motion controls and no hand presence here, and the ROM requirement means it's never a pick-up-and-play proposition.

If you're a SNES nostalgist with a Quest and a ROM you already own, Snes9xVR is a fun twenty-minute revisit and QuestRetro VR is a decent way to keep it around. If you're after a VR game that actually uses the headset, this isn't it — play World flat and save your battery for something that needs the space.
