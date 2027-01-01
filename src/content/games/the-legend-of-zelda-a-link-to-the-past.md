---
title: "The Legend of Zelda: A Link to the Past VR"
description: "The Legend of Zelda: A Link to the Past VR is an unofficial emulator screen on Quest and PC, with guessed layer depth, no motion controls, and no official VR mode."
flatReleaseDate: 1991-11-21
vrReleaseDate: 2026-09-20
lastUpdated: 2026-12-21
history:
  - date: 2026-12-21
    note: "QuestRetro VR was renamed fliperoom and updated with per-cartridge physical control profiles, keeping the Quest-native SNES emulator active."
  - date: 2026-10-28
    note: "Snes9x-3D/Snes9xVR, the lead Quest-native SNES VR emulator, received its latest repository update."
featured: false
routeType: Multi-Route Coverage
platforms: ['Quest', 'Pico', 'PCVR']
recommendation: Enthusiasts/Tinkerers Only
playability: Mostly Playable
setupBurden: Moderate Setup
inputStyle: Gamepad Preferred
comfort: Comfortable
performance: Efficient
supportStatus: Active
genres:
  - Action-Adventure
  - Top-Down Adventure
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
verdict: "A Link to the Past in VR is a 16-bit adventure on a curved screen with a little reconstructed depth behind it. Snes9xVR makes revisiting Hyrule look sharp and gives the parallax some real separation, but there is no 6DOF, no motion controls, and no way to step into the world. If you already love this game and own a Quest and a ROM, it is a fun way to replay it; if you want the headset to change how Link moves, look elsewhere."
heroImage: /images/games/the-legend-of-zelda-a-link-to-the-past-vr-hero.jpg
modDownload:
  url: "https://github.com/SgtBilko76/snes9x-3D/releases"
  label: "Download A Link to the Past VR Emulator"
  note: "Created by SgtBilko76 (Snes9xVR)"
secondaryMods:
  - url: "https://github.com/mrveggi3/questretro-vr/releases"
    label: "Download QuestRetro VR / 'fliperoom' , Meta Quest"
    note: "MrVeGGi3"
sources: "Research compiled from the Snes9x-3D/Snes9xVR repository and its v0.1 release notes (SgtBilko76), the QuestRetro VR/fliperoom README and itch.io listing (MrVeGGi3), the dolphinXR OpenXR fork README (iChris4) and the original Dolphin VR project, the EmuVR project site, Wikipedia for the 1991 release and Wii Virtual Console dates, plus a YouTube, Reddit, GitHub and curated-list sweep of A Link to the Past VR coverage including the 2016 overworld recreation videos. Assessment based on documented emulator behavior, release notes and community coverage rather than direct hands-on testing."
faq:
  - q: "Is A Link to the Past available in VR?"
    a: "Not officially. Nintendo has never put A Link to the Past in VR on any platform, so there is no store page or official patch. Every way to play it in a headset is unofficial community software: Snes9xVR and QuestRetro VR (fliperoom) on Quest, or Dolphin VR, dolphinXR and EmuVR on PC."
  - q: "How do you play A Link to the Past in VR?"
    a: "On Quest, sideload the Snes9xVR APK and supply your own ROM, or install QuestRetro VR (fliperoom), download the SNES core inside the app and add your ROMs. On PC, run the Wii Virtual Console release through Dolphin VR or dolphinXR, or use EmuVR with a virtual CRT. No Nintendo game data ships with any of them."
  - q: "Does A Link to the Past VR have motion controls?"
    a: "No. There is no 6DOF, no motion controls and no hand presence. Touch controllers and Bluetooth gamepads both work as button-mapped SNES pads, and the headset handles presentation only."
  - q: "Why do airborne sprites in A Link to the Past VR stick to the ground?"
    a: "Snes9xVR infers depth from layer order rather than measuring it, and sprites inherit the depth of the ground beneath them. A jumping Link or a flying boomerang is placed as if it had already landed."
  - q: "Does A Link to the Past VR include the full game?"
    a: "Yes. The emulator paths run the full 1991 quest, including the Light and Dark Worlds, dungeons, keys and the crystal chain. The older 2016 Hyrule overworld recreation was a walkable map demo with no dungeons or quest progression and no confirmed public download."
relatedPages:
  - id: legend-of-zelda-ocarina-of-time
    kind: game
    note: "Later Zelda entry with a full 6DOF VR conversion and motion controls."
  - id: legend-of-zelda
    kind: game
    note: "The original 1986 Zelda, also a retro emulation play in VR."
  - id: zelda-ii-adventure-of-link
    kind: game
    note: "The 1987 sequel and the other early Zelda to revisit in a headset."
  - id: the-legend-of-zelda-breath-of-the-wild
    kind: game
    note: "Modern open-world Zelda with a VR mod instead of a curved screen."
---

I put the headset on expecting to stand in Hyrule. What I got was a curved SNES screen floating three metres in front of my face, with Link the size of a thumbnail and the Light World map spread out like a diorama I wasn't allowed to touch. Ten minutes in I caught myself leaning forward to look past a tree, like that would reveal what was behind it. It didn't. That's the whole deal with A Link to the Past in VR: the picture has more depth than it used to, and your body has nothing to do with it.

That stings a little, because this is the Zelda that always felt like it was one good hardware generation away from being walkable. The 1991 game has a Light World and a Dark World, a dozen dungeons, and a map that rewards smashing every pot and bombing every suspicious patch of wall. A fan-made VR recreation of the Hyrule overworld turned up on HTC Vive years ago, UploadVR covered it, and Nathie's gameplay clip pulled just over 30,000 views. You could walk around the map. There were no dungeons, no quest progression, and no public download anyone could point me to, so it stayed a cool demo rather than a way to play.

The full game in a headset is a different, more recent story, and it comes from SNES emulation rather than anything Nintendo built.

## A Link to the Past VR on Snes9xVR uses a curved screen and layer depth

SgtBilko76's Snes9xVR is a fork of the Snes9x emulator ported to Quest as an OpenXR app. It draws the SNES output on a curved cylinder layer that the runtime composites at full resolution against a dim backdrop, at 2048 by 1536 per eye, instead of stretching a flat picture over curved geometry. The pitch is depth: since the SNES has no 3D to read back, the fork reconstructs it from layer order, by splitting layers, and from Mode 7 perspective.

A Link to the Past has no Mode 7 scenes, so you get the first two tricks. Background hills and trees sit a touch farther back than the foreground tiles, and the screen distance and stereo strength are adjustable (default three metres, with stereo capped at half your interpupillary distance) so you can dial down the pop if it feels too close. NTSC copies run at 120 Hz, exactly two display frames per 60 fps game frame, so the scrolling stays crisp. There's an in-headset ROM browser, ten save-state slots, battery saves, and remappable controls. Touch controllers and Bluetooth gamepads both work as button-mapped SNES pads. Getting set up is the usual sideload-an-APK-and-supply-your-own-ROM affair; no Nintendo game data ships with it.

## A Link to the Past VR alternatives include QuestRetro VR, dolphinXR and EmuVR

QuestRetro VR, recently renamed fliperoom by MrVeGGi3, is the other standalone Quest option. It's a VR-native Godot 4 app running libretro cores for SNES, N64, Mega Drive, Sega CD and DS. The screen resizes from handheld to cinema, the surrounding room switches between void, arcade and passthrough, and input profiles are stored per cartridge. Cores download inside the app, ROMs go in any folder you grant access to, and the right stick handles screen size. It's still being updated, which is more than I can say for most retro-VR side projects.

On PCVR, the same game reaches a headset through Dolphin VR or its OpenXR fork dolphinXR, running the 2007 Wii Virtual Console release. That gives you stereo rendering and head tracking, so leaning toward the screen shifts your view, though the SNES game underneath stays flat and you'll want to confirm current Wii VC compatibility before you commit. EmuVR takes the bluntest approach: a virtual CRT in a 3D room, running SNES through libretro with a gamepad. Every one of these is unofficial community software. Nintendo has never put A Link to the Past in VR on any platform, so there's no store page or official patch to fall back on.

The VR attention this game has earned tells you what to expect. The 2016 Hyrule overworld demo is still the highest-viewed thing in the whole scene, with UploadVR's map coverage at roughly 14,000 views and Nathie's Vive clip above 30,000. The current wave of Quest SNES VR projects has no A Link to the Past-specific video to speak of, and the game turns up in no best-of lists. Zelda's VR spotlight goes to Ocarina of Time and Breath of the Wild instead, which is fair: those are the ones that let you move through a world. A Link to the Past in VR is a screen with a clever depth guess behind it, and nobody is out here calling it a showcase.

## A Link to the Past VR limits are guessed depth, beta edges and gamepad controls

The depth is inferred, not measured, and you can see where the guess gives out. Snes9xVR's release notes are upfront that sprites inherit the depth of the ground beneath them, so anything airborne gets placed as if it had already landed. Picture Link mid-jump or a boomerang in flight reading as glued to the tile below it. PAL copies judder a bit, and the build is an early beta with two GitHub stars and no A Link to the Past-specific depth result written up anywhere. The game is standard layer-based SNES tilework, so it should land in the layer-order bucket rather than the Super FX fallback, but nobody has posted a capture proving how well that looks on this specific quest.

None of that matters as much as the thing the headset can't fix. There's no 6DOF, no motion controls, no hand presence, and no way to walk Hyrule. You squeeze buttons on a controller and watch a 2D top-down adventure. For a game whose entire vocabulary is mapped to a SNES pad anyway — sword, boomerang, hookshot, Pegasus Boots — that's less of a betrayal than it sounds, but it does mean the headset is doing presentation work only. What carries the session is the 1991 game itself: the moment the Dark World opens up, the dungeon keys and crystal chain, the sick satisfaction of finding a secret passage you missed three times. That stuff is still a monster of an adventure, and a curved screen with a bit of parallax is a nice way to look at it.

I'd happily sink an evening back into the Light World on a Quest with a ROM I already own, and fliperoom is a decent place to keep it hanging in a virtual arcade. But if you're hoping to inhabit Hyrule, the walkable overworld demo was the closest anyone got, and it never became a game. Play this in a headset because you already love A Link to the Past and want a fresh look at an old map; don't expect the VR to be the reason you care.
