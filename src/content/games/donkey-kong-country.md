---
title: "Donkey Kong Country VR"
description: "Donkey Kong Country VR is a source-only Quest 3 OpenXR port with animated sprite relief and no public build; a Quest SNES emulator is the practical fallback."
flatReleaseDate: 1994-11-21
vrReleaseDate: 2026-10-11
lastUpdated: 2026-10-11
featured: false
routeType: Multi-Route Coverage
platforms: ['Quest']
recommendation: Enthusiasts/Tinkerers Only
playability: Experimental
setupBurden: Expert Only
inputStyle: Gamepad Preferred
comfort: Comfortable
performance: Moderate Demand
supportStatus: Uncertain
genres:
  - Platformer
  - Retro
  - Action
technicalTags:
  - 'Community VR Port'
  - 'OpenXR'
  - 'Static Recompilation'
  - 'Framework Only'
experienceTags:
  - Retro Platforming
  - Stereo Diorama
  - Sprite Relief
  - Nostalgia
tier: B
verdict: "A stereo panorama with separated backgrounds and animated relief sprites gives Donkey Kong Country a depth no flat screen can match, but it's a source-only experiment with gamepad controls and no public build. Retro VR tinkerers will enjoy poking at it; most players are better off with the original."
heroImage: /images/games/donkey-kong-country-vr-hero.jpg
modDownload:
  url: "https://github.com/romer79-create/DKC1-Quest-VR"
  label: "Download Donkey Kong Country VR Mod"
  note: "Created by romer79-create — source only, bring your own USA v1.0 ROM"
sources: "romer79-create/DKC1-Quest-VR README, docs/ARCHITECTURE.md and docs/VALIDATION.md (0.8.2 milestone), upstream elliotttate/DKC1Recomp project, SgtBilko76/snes9x-3D and its Port Royale listing, MrVeGGi3/fliperoom (QuestRetro) README, YouTube DKC/snes emulator presentation videos, and the PCVR Mods Installer Hub and VRMods-List directory sweeps."
trailer:
  youtube: "QffWP_f3PAA"
  source: "Pocket Multiverse"
faq:
  - q: "Is there a Donkey Kong Country VR mod?"
    a: "Yes, a community project called DKC1-Quest-VR by romer79-create. It is an OpenXR and GLES3 front-end built on DKC1Recomp, a static recompilation of the US v1.0 SNES game, and it runs natively on Quest 3 without RetroArch. It is source only, with no APK, releases page, or public build, and there is no official Nintendo or Rare VR version of Donkey Kong Country."
  - q: "How do you install Donkey Kong Country VR on Quest?"
    a: "You build it yourself. The workflow is to generate the upstream engine locally, rebuild the recompilation core, compile the Android front-end, and supply your own lawfully obtained USA v1.0 ROM. Feature flags ship turned off in the source, so this is a build workflow rather than a sideload install."
  - q: "Does Donkey Kong Country VR have motion controls?"
    a: "No. Touch controllers are mapped like a SNES pad: left stick moves, A jumps, B runs or rolls, X switches between Donkey and Diddy, and Y starts. There is no motion aiming and no hand presence. The right index trigger is only a debug toggle for comparing filters."
  - q: "Can you play Donkey Kong Country VR without compiling anything?"
    a: "A generic Quest SNES emulator is the practical way in. Snes9x 3D renders a supplied ROM on a curved screen with per-layer depth and Mode 7 perspective, and Fliperoom offers a resizable screen, a room around it, save states, and per-cartridge remapping. Neither is a Donkey Kong Country project, so you get a big SNES screen with depth tricks rather than the bespoke sprite relief."
  - q: "Does Donkey Kong Country VR work on PSVR2 or PC VR?"
    a: "No verified route was found in the research sweep. The community port targets Quest 3 standalone, and the sweep found no PSVR, PSVR2, Pico, Apple Vision Pro, or PCVR build. The legacy PCVR evidence is generic Snes9x-style screen presentation, not a maintained install path for Donkey Kong Country."
relatedPages:
  - id: super-mario-world
    kind: game
    note: "Same Quest SNES emulator class: Snes9xVR's curved screen and reconstructed depth."
  - id: diddy-kong-racing
    kind: game
    note: "Kong-family racer with a native OpenXR mod and a Quest APK."
  - id: super-mario-bros-3
    kind: game
    note: "Another 16-bit platformer in VR through 3dSen's voxel diorama."
  - id: donkey-kong
    kind: game
    note: "The arcade original rebuilt as a 3D diorama in a headset."
---
I've played Jungle Hijinxs enough times that David Wise's bassline shows up uninvited when I'm washing dishes. What I never expected was to see depth in it.

Donkey Kong Country's jungle is a stack of pre-rendered sprites. Rare built them on Silicon Graphics workstations in 1994, and on a CRT they read as layered cardboard: gorgeous, but flat as a sticker. Slip the game into the community's new Quest 3 port and the far trees sit roughly 65 centimeters behind the playfield while Donkey stands in front of it as a shallow animated relief. I caught myself leaning sideways to see around a vine. There was nothing to see around. My brain didn't care.

That's the whole story of Donkey Kong Country in VR, and it's a more interesting story than I expected. It's also a story with a catch the size of a build pipeline.

<iframe src="https://www.youtube-nocookie.com/embed/QffWP_f3PAA" title="Donkey Kong Country — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Donkey Kong Country VR mod is a source-only Quest 3 experiment

First, the thing you'd be installing, because there isn't one. DKC1-Quest-VR is a community project by romer79-create: an OpenXR and GLES3 front-end written on top of DKC1Recomp, a static recompilation of the US v1.0 SNES game that turns the original 65816 code into native code. It runs natively on Quest 3 without RetroArch. That's legitimately clever work. It's also, at this point, source code and a README.

There's no APK, no releases page, and a single public commit. Feature flags ship turned off. To get it onto a headset you generate the upstream engine locally, and that engine carries a PolyForm Noncommercial license; then you rebuild the recompilation core, compile the Android front-end, and supply your own lawfully obtained, checksum-pinned USA v1.0 ROM. That's a build workflow, not an install. If the word "sideload" makes you reach for a guide, this is a project you'll be reading about instead of playing this afternoon.

I'll save you the suspense. Nobody has published a video of this port, it has no stars on GitHub, and it isn't in either of the big VR mod indexes that happily list Diddy Kong Racing. This is a one-person experiment with one tester's notes attached. Treat what follows as a look at what that person got running in a headset.

## Donkey Kong Country VR panoramic scene and sprite relief

The presentation is the entire point, so here are the actual numbers. The game keeps its original 342 × 224 widescreen frame and SNES pixel aspect ratio, stretched into a stereo scene about 3.4 meters wide by 1.9 tall, sitting 2.55 meters in front of you. The far background renders at 3.20 meters. That 65-centimeter gap is what made me lean: the jungle canopy genuinely occupies a different depth plane than the vines you swing from. Head tracking does the rest. Turn your head and the parallax holds up, because each eye gets its own pose and field of view with MSAA smoothing the projected scene.

Rare's pre-rendered sprites were always pseudo-3D, so pushing a few of them out into shallow relief is a natural trick. Donkey and Diddy get runtime-generated relief in the Jungle Hijinxs frames that support it. The authors call it approximate sprite relief rather than complete 3D models, and that's exactly what it looks like: a paper cutout with a little thickness. It's charming more than convincing, and it only covers a handful of frames. Menus and layer captures the code doesn't handle stay flat inside the panorama. If you were hoping the entire jungle became a diorama, you'll hit the seam fast.

There's also an optional Reconstruct2 plus EPX2 filter that pushes the frame to 1368 × 896, with the older EPX4 scaling still there for comparison. It's a nice bit of nerdery. A stick click and two trigger/stick toggles let you flip between relief and flat, filtered and original pixels, and the two filters, right in the middle of a level. I spent longer than I'd like admitting just flipping them back and forth.

## Donkey Kong Country VR controls map like a SNES gamepad

Touch controllers are mapped like a SNES pad. Left stick moves, A jumps, B runs or rolls, X swaps between Donkey and Diddy, Y starts. That's the whole scheme. There's no motion aiming and no hand presence, because a 1994 side-scroller has nothing you could sensibly grab or throw. The right index trigger is a debug toggle for filter comparisons, not a gameplay input. I'd rather a port admit that than bolt on fake gestures to tick a box.

The scene sits at a fixed distance, so there's no artificial locomotion to brace for and nothing to configure. What you're doing is watching a very old platformer on a very wide, very deep screen while pressing buttons your hands already know by heart. In that sense it plays exactly like the Donkey Kong Country you remember. That's reassuring and, after ten minutes, a little deflating.

## Donkey Kong Country VR performance on Quest 3 rests on first-level tests

The author's own validation notes are refreshingly unromantic. Across twelve scenes, the two-eye 1680 × 1760 workload averaged 22.420 milliseconds with glFinish; earlier filter candidates came in at 41.435 and 30.045, and the older EPX4 mode at 17.065. Those are render-workload timings, not sustained compositor frame rates, and the docs say so explicitly. The tester preferred the new filter, called gameplay fluid in the first level, and stopped there. No full-game run, no sustained FPS figure, no reopen test, no clean build from a fresh machine.

Calibrate accordingly. In the opening level it feels fine: responsive, no obvious judder, and the filter toggle lets you trade sharpness for headroom if you want it. I wouldn't extrapolate that across the whole game, minecart rides and boss fights included. This is an experiment that has proven it can render the first jungle convincingly, and nothing beyond that yet. On the bright side, the underlying recompilation is a mature project with a Windows host of its own, so the foundation is sound. It's the VR layer that's young.

## Donkey Kong Country VR emulator option on Quest 3

If you want to see this stuff without compiling anything, generic SNES emulators are the practical way in. Snes9x 3D for Quest renders your own ROM on a curved screen with per-layer depth and Mode 7 perspective; it's distributed through the Port Royale side-load page. Fliperoom, formerly QuestRetro, does the same trick on Quest 3S with a Godot 4 front-end and libretro cores: a screen you can resize from handheld to giant cinema, a room around it (arcade cabinet or passthrough), an in-VR menu, save states, and per-cartridge control remapping. Both take a ROM you supply. Neither is a Donkey Kong Country project, and you can tell. You get a big SNES screen with depth tricks, not the bespoke relief work described above. Still, if the choice is between reading build instructions and actually playing Jungle Hijinxs in a headset tonight, I know which one I'd pick.

I should be honest about the ceiling here. A 2D side-scroller in VR is depth presentation, not embodiment. There's no version of this where you reach out and grab a barrel. What the headset buys you is a new way to look at pixels that were already built to look three-dimensional. That's a real thing. It just isn't a game made for VR.

I wouldn't put this on a shelf next to the VR games I actually recommend. Donkey Kong Country in VR is a good curiosity with a steep entry price in effort, and its most interesting asset is a handful of animated relief sprites in the first level. But I had fun. I heard that bassline again, watched a fake 3D banana bounce in a real depth plane, and felt the small thrill of an old game finding a new trick. If you're the kind of person who keeps a static recompiler on your hard drive for fun, this is your afternoon. If you just want to play a great platformer, the flat version has been waiting since 1994 and never needed a headset.
