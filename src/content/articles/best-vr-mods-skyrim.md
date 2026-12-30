---
title: "Best VR Mods for Skyrim: The Essential 2026 Stack"
description: "Skip the 200-mod flat Skyrim list. A VR-first install order for SKSEVR, VRIK, HIGGS, PLANCK, and the handful of mods that fix Skyrim VR's hands, UI, and frame rate."
pubDate: 2026-12-29
lastUpdated: 2026-12-29
author: Ian
category: guide
heroImage: /images/articles/best-vr-mods-skyrim-hero.jpg
tags: ['2026', 'skyrim-vr', 'vr-modding', 'skse-vr', 'vrik', 'install-guide']
relatedPages:
  - id: skyrim
    kind: game
    note: "The flat game page for the RPG underneath the VR port."
  - id: dlss-5-skyrim-vr
    kind: article
    note: "Upscaling and frame-generation options for Skyrim VR."
  - id: best-vr-games-for-beginners
    kind: article
    note: "Headset basics for readers new to VR calibration and comfort."
  - id: top-vr-modding-news-2025
    kind: article
    note: "Recent context on how fast the VR mod scene moves."
---

Skyrim VR hit PC VR through Steam on 3 April 2018: a 64-bit build on the Special Edition-era codebase, with Dawnguard, Hearthfire, and Dragonborn bundled in, running on SteamVR headsets from Vive and Rift through to Index. It is a huge RPG in a headset. It is also a port that gives you no body to look down at, pastes a flat-screen interface over a 3D world, and drops frames in the exact places where the world is busiest. Those are installation problems, not taste problems, and a short VR-first stack fixes most of them.

Most "best Skyrim VR mods" lists are flat [Skyrim](/games/skyrim/) lists with a VR label stapled on. That is why so many people bounce off this port: they dump two hundred texture and lighting plugins into a manager, the VR-specific binaries never load, and they blame the headset. I would rather hand you ten mods in install order, each with a job the vanilla port cannot do, and a troubleshooting section for the failures that turn up in practice. By the end you should have a loadout you can put together this weekend without touching a 200-mod Wabbajack list.

## Vanilla Skyrim VR gives you a hundred-hour RPG with the wrong hands, UI, and frame rate

Four things go wrong the moment you put the headset on, and they are all fixable. You have no visible player body or hands to look down at, so interactions feel like floating a cursor through a world instead of standing in it. The interface is a flat-screen holdover that was never laid out for stereoscopic viewing. Scale drifts because the port has no player-height calibration worth trusting, so doorways and tables can feel off. And performance falls over in cities, where the CPU carries most of the load while your headset is trying to hold 72, 80, 90, or 120 Hz depending on the display.

The 17 November 2017 PlayStation VR release has no mod support, so everything below is PC-only. If you are on PSVR, stop here. If you are on PC, the good news is that Skyrim VR shares enough with Special Edition to inherit a lot of the flat-game ecosystem, while still needing its own VR-specific binaries and patches. That "almost compatible" relationship is both the reason this port is the deepest VR RPG around and the reason so many installs break.

## The foundation is three tools, and getting this wrong ruins everything after it

Install in this order: SKSEVR, the VR Address Library, then Mod Organizer 2 (MO2). SKSEVR is the VR-specific build of the Skyrim Script Extender, and it has to match the version of your Skyrim VR executable. Do not grab a Special Edition SKSE package and drop it into the VR folder — the executable version and the binary targets are not interchangeable. Put the SKSEVR files beside the Skyrim VR game executable, check that the version it lists matches your installed build, and launch through the SKSEVR loader. Success condition: a SKSE-dependent mod's in-game menu appears. If it does not, you launched the stock executable or your SKSEVR build is mismatched, and no mod below it will work.

Next, install the VR Address Library. A lot of SKSE plugins rely on it to find the right addresses in the executable, and VR uses its own address library rather than the Special Edition one. Success condition: SKSE plugins that list it as a requirement load without throwing a version or address error on launch. If a compatible plugin still refuses to start, missing or wrong-version address data is the first thing I check.

I use MO2 as the manager because it keeps mods in a separate folder instead of overwriting the game directory, which makes a broken install reversible. Point MO2 at the Skyrim VR installation, install your archives through it, and keep the two panes straight: the left pane decides which mod's files win when two mods ship the same file, and the right pane is your plugin load order. Masters load before the plugins that depend on them. Success condition: launching Skyrim VR from inside MO2 brings up the same SKSEVR-powered menus you got from the loader directly, with your enabled mods listed in the manager.

USSEP — the Unofficial Skyrim Special Edition Patch — is the one foundation call I would not make blind. Its VR compatibility has needed separate handling, and a Special Edition patch is not automatically a VR patch. Check the current VR status before you install it, and if the version on offer does not explicitly support Skyrim VR, leave it out rather than letting a flat-game patch overwrite VR-specific records. VR-specific compatibility patches are frequently separate from Special Edition ones; that distinction bites more loadouts than any single mod.

## VRIK, HIGGS, and PLANCK rebuild the body the port never gave you

Install these three together, in that order, and treat them as one unit. **VRIK Player Avatar** gives you a visible body, inverse-kinematics arms and legs, holsters, and selfie and gesture support. It is the mod that makes looking down in Skyrim VR feel like standing somewhere instead of operating a camera. Calibrate your player height in VRIK as part of the install, before you walk into your first interior: if doorframes, counters, and NPCs feel wrong, bad height calibration is the cause far more often than a broken mesh. Success condition: your arms line up with where your controllers are, your body matches your own height, and you can see your hands and weapon without clipping through your face.

**HIGGS** adds physical hand interaction — grabbing, pulling, and touching objects in the world rather than pressing a button at them. **PLANCK** handles physics, ragdolls, and melee collision for VR. Where they split: VRIK owns the body and holsters, HIGGS owns what your hands do to objects, and PLANCK owns how weapons and bodies collide and react. Install HIGGS next, then PLANCK, then check that grabbing a loose item, drawing a weapon from a holster, and landing a melee hit all behave before adding anything else. Success condition: you can pick objects up with your hands, weapons connect with targets at the distance your arm reaches, and ragdolls do not explode across the room.

Where this trio breaks is also predictable. Body-replacement and physics mods from flat Skyrim — CBBE, UNP, HDT-SMP, FSMP and their ilk — do not have guaranteed VR support, and stacking one of them on top of VRIK and PLANCK is how you get stretched limbs and twitching collisions. Holster placement can fight other equipment mods. If your hands or weapon suddenly drift, pull the last physics or body mod you added before you start reinstalling VRIK. Skin and cloth physics are a second-pass decision, not part of a first-weekend stack.

## Spell Wheel VR and Weapon Throw VR fix what vanilla controls never could

**Spell Wheel VR** puts spell and equipment selection on a radial menu built for a controller instead of a flat inventory screen. **Weapon Throw VR** makes throwing weapons an actual physical gesture. I install both right after the body trio because they complete the loop: VRIK gives you a body, HIGGS and PLANCK give that body physical reach, and these two give you something worth doing with it. Success condition: you can swap spells or gear without opening a full menu mid-fight, and a thrown weapon leaves your hand and behaves like a physical object rather than a scripted animation.

The failure mode here is input and physics competition. Radial menus and equipment mods both want controller binds, so two UI mods remapping the same button will silently disable one of them. Throwing weapons and PLANCK both touch physical projectile and collision behavior, so if throws start bending, bouncing strangely, or failing to register on impact, disable Weapon Throw VR first and see whether PLANCK alone is clean, then re-add. **Skyrim VR Tools** is worth a look as a SKSEVR utility plugin for VR fixes and features, but it is also a SKSE plugin, so it inherits the version-matching rule from the foundation: if it does not load, check SKSEVR and the VR Address Library before touching load order.

Then fix the interface. **SkyUI-VR** is the VR-compatible port of SkyUI, and it belongs ahead of any flat-screen UI mod you might be tempted to carry over. Generic SkyUI builds and flat MCM-style menus are a common source of unreadable or off-screen panels. Success condition: inventory and settings menus are legible at comfortable distance without tilting your head or backing away from them.

## Comfort and movement settings are part of the install, not an afterthought

Before your first dungeon, set turning and height deliberately. I start with snap turning: discrete steps are easier on my stomach in narrow interiors, and Skyrim VR's tight corridors are where smooth turning makes people nauseated. Smooth turning is fine if you have your VR legs, but make the call before you are inside Bleak Falls Barrow and halfway through a fight. If this is your first time sorting out headset comfort and locomotion at all, the [beginner VR games guide](/articles/best-vr-games-for-beginners/) covers the headset-side basics I assume you already know.

Standing is how I play VRIK and HIGGS, because both are built around your arm positions and physical reach. If you need to play seated, **Be Seated** is the VR-specific mod for seated interactions, and it is the only way I would attempt a seated Skyrim VR run — without it, standing-height calibration puts your hands somewhere you are not. Success condition: your seated or standing height puts you at the right eye level for doors, NPCs, and weapon swings, and turning does not make you reach for a wall.

Locomotion is where the body mods and the comfort settings meet. Confirm your movement and sprint binds still work after installing VRIK, HIGGS, and the controller-facing mods, and check that you can turn, strafe, draw, and grab without two mods claiming the same input. A mod that launches cleanly but leaves you unable to turn or draw is not installed, as far as I am concerned.

## Frame rate belongs in the install order, ahead of visual overhauls

VR headsets live at 72, 80, 90, or 120 Hz, and Skyrim VR cities are CPU-heavy while high-resolution rendering and modded lighting or geometry hammer the GPU. That means the conservative baseline is performance first, visuals second. Install **VR FPS Stabilizer**, which adjusts settings dynamically to hold your frame rate, and **VR Performance Toolkit**, which brings foveated rendering, upscaling, and sharpening. Success condition: the headset holds its target refresh rate in town without obvious stutter, and you can still read signs and UI at the edges of your view.

That trade-off has a cost. Foveated rendering and upscaling buy frames by giving up peripheral clarity, and sharpening or aggressive upscaling can introduce artifacts. If the image starts smearing around the edges or shimmering on fine geometry, back off the upscaling before you start deleting body mods. If cities still stutter after you have lowered rendering cost, you have hit the CPU wall, and no texture pack or weather overhaul is going to fix it. If you want to go further into upscaling and frame generation for this specific game, our [DLSS 5 Skyrim VR coverage](/articles/dlss-5-skyrim-vr/) is the deeper dive.

I would leave weather, lighting, and worldspace overhauls for a second pass. General Skyrim names like Cathedral Weathers, Lux, SMIM, Noble Skyrim, Majestic Mountains, and DynDOLOD or TexGen circulate in VR loadouts, but their VR compatibility is version-dependent rather than guaranteed. Adding them before the body, controls, and frame rate are stable makes every later crash harder to trace.

## Most broken loadouts fail on conflicts you can trace by symptom

**SKSE menus never appear, or a plugin refuses to load.** You launched the stock executable, your SKSEVR build does not match your Skyrim VR executable version, or the VR Address Library is missing or for the wrong version. Fix those three before touching load order. A Special Edition SKSE plugin will not rescue a VR install; binary SKSE plugins and UI mods need VR-specific builds or ports.

**My body scale is wrong, my arms float, or my hands clip.** Check VRIK's height calibration first, then look for a flat-Skyrim body or physics mod in the loadout. CBBE, UNP, HDT-SMP, and FSMP do not have guaranteed VR support. Remove them before reinstalling VRIK.

**Grabbing fails, items fly off, or melee hits feel wrong.** HIGGS, PLANCK, and Weapon Throw VR all touch physics or interaction. Disable the most recently added one, retest grabbing and melee, and re-add only when the conflict is clear. Do not try to run two competing physics authorities at once.

**Menus are unreadable, off-screen, or overlapping.** You have a flat-screen UI mod or a non-VR SkyUI build fighting SkyUI-VR. MCM Helper, moreHUD, and A Matter of Time are the names I see most often with VR caveats, so check whether the VR port exists before installing any of them.

**Dialogue or shouts misfire, or audio repeats.** Voice-recognition and dialogue mods such as Dragonborn Speaks Naturally hook the same systems. Pull voice and dialogue mods one at a time until the behavior settles, rather than muting your way around it.

**Cities stutter or the headset drops below refresh rate.** Lower render resolution and lean on VR Performance Toolkit and VR FPS Stabilizer first. If the dip is confined to crowded cells, it is the CPU limit, and more visual mods will only make it worse. Load-order traps tie the whole list together: VR-specific compatibility patches are often separate from Special Edition patches, and a flat-game patch can overwrite VR records if you let it win in the left pane.

## The first ten mods are the whole weekend's work

If you want the short version to install in order, this is the stack I would build from a clean PC Skyrim VR install, with MO2 handling the files. Version numbers and requirements change, so match every file to your Skyrim VR executable and read its current VR requirements before you click download.

1. **SKSEVR** is the VR script extender, matched to your executable version and launched before anything else depends on it.
2. **VR Address Library** provides the address data SKSE plugins need in VR, distinct from the Special Edition library.
3. **SkyUI-VR** puts readable, VR-ported inventory and menus ahead of any flat-screen UI mod.
4. **VRIK Player Avatar** gives you a visible body, IK limbs, holsters, height calibration, and gestures.
5. **HIGGS** is the mod for physical hand grabbing, pulling, and interaction with objects in the world.
6. **PLANCK** handles VR physics, ragdolls, and melee collision, covering how weapons and bodies collide and react.
7. **Spell Wheel VR** is the mod that puts radial spell and equipment selection on a controller.
8. **Weapon Throw VR** makes weapon throwing a physical gesture and goes in after PLANCK so you can isolate the physics.
9. **VR FPS Stabilizer** is the mod that makes dynamic setting changes to hold your headset's refresh rate.
10. **VR Performance Toolkit** brings foveated rendering, upscaling, and sharpening once the core is running.

Optional add-ons once all ten are stable: Be Seated for seated play, MageVR for gesture-based spellcasting, Dragonborn Speaks Naturally for shout and dialogue voice recognition, and Skyrim VR Tools for VR utility fixes. Alternate Start - Live Another Life is a reasonable way to skip the vanilla intro if you want to test your calibration in an open area, though it is a flat-Skyrim staple rather than a VR fix, so treat it as optional. Do not add weather, lighting, or body-physics overhauls until you have played long enough to know which of the ten above needs adjusting.

## A Wabbajack list is the escape hatch, not the default

Wabbajack automates full mod-list installation, and FUS and UVRE are the two Skyrim VR lists that come up most often. I would not tell you either one is current in December 2026 or promise what is inside it: list contents and maintenance status move, and the [2025 VR modding news roundup](/articles/top-vr-modding-news-2025/) is a good reminder of how quickly this scene shifts. Before you let a list touch your install, check that it targets Skyrim VR rather than Special Edition, confirm when it was last updated, and be willing to treat the ten-mod stack above as the fallback when a curated list pulls in a conflict you do not want to debug.

Ten mods are enough. Skyrim VR's 2017 port got scale, hands, UI, and performance wrong, and a small VR-specific foundation fixes those four things without turning your install into a second job. Build it in order, verify each step before moving on, and the hundred-hour RPG underneath becomes the reason you keep the headset on.
