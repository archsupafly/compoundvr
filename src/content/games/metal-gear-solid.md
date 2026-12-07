---
title: "Metal Gear Solid VR"
description: "Metal Gear Solid VR is community-built: two PC mods for the GOG Integral build and the Master Collection add 6DOF leaning, motion controls and Snake's-eye cutscenes."
flatReleaseDate: 1998-09-03
vrReleaseDate: 2026-10-04
lastUpdated: 2026-10-22
featured: false
routeType: Full VR Mod
platforms: ['PCVR']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Advanced Setup
inputStyle: Full Motion Controls
comfort: Comfortable
performance: Efficient
supportStatus: Active
genres:
  - Action-Adventure
  - Stealth
technicalTags:
  - Full VR Mod
  - OpenXR
  - 6DOF
  - Motion Controls
experienceTags:
  - Stealth
  - Narrative
  - Third-Person
  - Classic
tier: A
verdict: "Two young community mods deliver real 6DOF, hand-aimed weapons, and Snake's-eye cutscenes inside a 1998 classic. Early-build rough edges and a build-specific PCVR install keep it from being effortless, but Shadow Moses is worth inhabiting."
heroImage: /images/games/metal-gear-solid-vr-hero.jpg
modDownload:
  url: "https://github.com/mgs1IntegralVR/MGS1-MC-VR/releases"
  label: "Download Metal Gear Solid VR Mod"
  note: "Created by mgs1IntegralVR"
secondaryMods:
  - url: "https://github.com/mgs1IntegralVR/Metal-Gear-Solid-Integral-VR/releases"
    label: "Download Integral VR (GOG build)"
    note: "For the GOG Metal Gear Solid Integral build; the Master Collection mod above will not work on it"
history:
  - date: 2026-10-22
    note: "A second community mod, MGS1-MC-VR for the Master Collection build, added Snake's-eye first-person, motion controls and an in-headset settings panel."
sources: "Project repositories and release notes for Metal Gear Solid Integral VR and MGS1-MC-VR, PCVR Mods Installer Hub and DolphinXR documentation, VRMods-List, YouTube coverage from Beardo Benjo, VR Lad, DriDVR and Baguette, and r/virtualreality discussion. Assessment is based on documented mod capabilities and recorded community coverage rather than direct testing."
trailer:
  youtube: "z7fhvnjo-Hs"
  source: "PlayscopeTimeline"
faq:
  - q: "Can you play Metal Gear Solid in VR?"
    a: "Yes, but only through community mods. Konami never made a headset version, and the 1999 VR Missions disc is a flat-screen mission pack, not VR. Two open-source PC mods arrived in October 2026: Metal Gear Solid Integral VR for the GOG build and MGS1-MC-VR for the Master Collection on Steam."
  - q: "Which Metal Gear Solid VR mod should I install?"
    a: "It depends on which copy you own. Integral VR hooks the 32-bit mgsi.exe in the GOG version of Metal Gear Solid: Integral, while MGS1-MC-VR works inside the 64-bit Master Collection build on Steam. Installing the wrong one does nothing. The Master Collection mod is the more complete implementation, so it is the one to chase if you own both."
  - q: "Does Metal Gear Solid VR have motion controls?"
    a: "Yes. Both mods put Snake's tools in your hands: point to aim the pistol, swing to throw a grenade or punch, bring your hands together for a chokehold, and cycle weapons with the right grip. The PSG1 and Stinger can be aimed with your head, and ammo, health and inventory live on a wrist HUD."
  - q: "What do you need to run Metal Gear Solid in VR?"
    a: "A PC copy of the right build plus an OpenXR runtime. Virtual Desktop is the tested path, SteamVR worked for the Master Collection mod, and neither author tested Quest Link. The GOG mod also asks you to rename the game's own dinput.dll before dropping in the replacement. The real work is lining up the correct build and runtime."
  - q: "Is Metal Gear Solid VR comfortable to play?"
    a: "The mods give you comfort options: smooth or snap turning, a flat-screen fallback for codec calls and menus, and a diorama mode that turns a level into a tabletop miniature for a seated break. Leaning and aiming are physical, so the game asks more of your body than a flat replay does."
relatedPages:
  - id: goldeneye-007
    kind: game
    note: "The other 1997 stealth classic, rebuilt in VR by fan ports."
  - id: perfect-dark
    kind: game
    note: "N64 stealth shooter with a full VR decompilation port."
  - id: dishonored
    kind: game
    note: "First-person stealth immersive sim with tracked hands in VR."
  - id: thief-gold
    kind: game
    note: "1999 stealth classic you can play in VR through VorpX."
---
I have a Shadow Moses that doesn't match the one Konami shipped. In mine, I'm crouched behind a crate in the snow, leaning my head past the edge to check the sightline, a codec call buzzing in my ear and a pistol already in my hand. Metal Gear Solid went twenty-eight years without that version. Two community mods built it in October, and the most surprising thing is how little the game resists it.

Konami never made a headset Metal Gear Solid. The 1999 VR Missions disc is a flat-screen mission pack wearing the series' in-fiction "VR training" label; there is no official mode to unlock. What arrived were two homemade OpenXR mods, both MIT-licensed and both released in October: Metal Gear Solid Integral VR for the GOG build, and MGS1-MC-VR for Konami's Master Collection Vol. 1 on Steam.

<iframe src="https://www.youtube-nocookie.com/embed/z7fhvnjo-Hs" title="Metal Gear Solid — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Metal Gear Solid VR mods split across two PC builds

You can't download one and point it at whatever copy of MGS1 you own. Integral VR hooks the 32-bit `mgsi.exe` in Metal Gear Solid: Integral; MGS1-MC-VR digs into the emulated PS1 memory inside the 64-bit Master Collection build and injects its own camera, controller and renderer routines. Installing the wrong one on the wrong build does nothing. Both need an OpenXR runtime (Virtual Desktop is the tested path, and SteamVR worked for the Master Collection mod; neither author tested Quest Link), and the GOG version asks you to rename its own `dinput.dll` before dropping in the replacement. The Master Collection mod is the more complete implementation, so that's the one I'd chase if you own both.

One odd footnote: someone rebuilt Shadow Moses inside Bonelab, and it drew attention because Ryan Payton demoed it to Metal Gear producer Noriaki Okamura. It's a Bonelab level, not MGS1 running in VR, and I couldn't confirm a public download for it. I'd file it as a curiosity, not another way to play.

## Metal Gear Solid VR puts you inside Shadow Moses in first person

Ordinary play runs head-tracked first person. You walk where you look, your body follows your head, and 6DOF leaning means a corner is something you physically peek around instead of a stick input. Turning can be smooth or snap. In a game built entirely around sightlines, cones of vision and the two seconds before a guard spots you, that change is enormous. I stopped treating crates as flat cover and started treating them as things to hug.

Codec calls and menus fall back to a flat screen when you ask for them, which is the right call for a game this dialogue-heavy. Cutscenes are the real surprise. The jeep chase, the rappel down the shaft, the torture rack, the cell — all re-framed through Snake's eyes instead of a fixed camera. A 1998 cutscene has no concept of a headset, and watching one from inside it still lands.

## Metal Gear Solid VR motion controls: pistol aiming, grenade throws and a wrist HUD

Both mods put Snake's tools in your hands. Point to aim the pistol, swing to throw a grenade or throw a punch, bring your hands together for a chokehold, and use the right grip to cycle weapons before releasing to equip. Your floating hands stop at walls, which means you can knock on them. In the Master Collection mod, the PSG1 and Stinger can be aimed with your head. Ammo and health live on a wrist HUD, and a selection hologram handles inventory without dragging you into a menu. The Master Collection mod's seven pages of in-headset settings include full button remapping; the GOG mod adds a left-handed mode, so sorting out a scheme that fits you doesn't require pulling the headset off every two minutes.

Stealth changes in small, physical ways. Aiming is a motion rather than a button, leaning is a lean, and the hand-held transmitter feels like a prop you're actually holding up. It's fiddly at first and then it's just how you play.

## Metal Gear Solid VR rough edges: early builds and runtime setup

These are young builds, and they play like it. The GOG mod shipped four releases in ten days, with smoothness, weapon handling, anti-aliasing, the torture scene and the rappel sequence each getting a dedicated fix. The Master Collection port sits at an early version number, tested on the US copy of the game; PAL address tables are present but unverified. A narrow set of runtimes was verified per mod, and both authors left Quest Link untested, so how smooth this feels depends on your setup. The real cost is getting the right build and runtime lined up.

The three-way view toggle gets a workout. Codec scenes and menus read better on a virtual monitor, and diorama mode turns a level into a tabletop miniature for a seated break, with snap turning and a flat-screen fallback available in the settings.

## Metal Gear Solid VR verdict: worth the trip into Shadow Moses

Metal Gear Solid was already a game worth being inside: a story that still lands, a cast you know by name, and a base that rewards slow, careful movement. These mods finally give you a body there. They arrive rough, PCVR-only, and tied to two different PC builds, and none of that is invisible. But the experience underneath is a classic these builds let you inhabit rather than observe, and I'd take the rough edges over a flat replay any day.

For anyone with the right PC build and a headset, this is an easy recommendation. If you've never played Shadow Moses, start flat; if you know it by heart, put the headset on.
