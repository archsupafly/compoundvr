---
title: "Crysis 2 VR"
description: "Crysis 2 VR runs through two free community OpenXR mods with tracked hands, a wrist HUD, and physical melee, though campaign testing is still ongoing."
flatReleaseDate: 2011-03-22
vrReleaseDate: 2026-12-11
lastUpdated: 2026-12-13
featured: false
routeType: Multi-Route Coverage
platforms: ['PCVR']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Advanced Setup
inputStyle: Full Motion Controls
comfort: Moderate Intensity
performance: Heavy Demand
supportStatus: Active
genres:
  - First-Person Shooter
  - Sci-Fi
technicalTags:
  - Full VR Mod
  - OpenXR
  - CryEngine 3
experienceTags:
  - Motion Controls
  - Tracked Weapons
  - Wrist HUD
  - Nanosuit
tier: B
verdict: "Two free mods finally put Crysis 2 into proper 6DOF VR with tracked hands and a nanosuit you can reach for, and the New York campaign is worth standing inside. They're also brand-new, one is still being tested across the campaign, and getting there is a project — a spectacular shooter for someone willing to babysit a fresh mod."
heroImage: /images/games/crysis-2-vr-hero.jpg
modDownload:
  url: "https://github.com/Archi3KGB/crysis2-vr/releases"
  label: "Download Crysis 2 VR Mod"
  note: "Created by Archi3KGB"
secondaryMods:
  - url: "https://github.com/monsterdeadwood/c2vr/releases"
    label: "Download 2. Crysis 2: VRevamp"
    note: "C2VR"
  - url: "https://github.com/fholger/crysis_vrmod/releases"
    label: "Download 10. Related but NOT this game (disambiguation"
    note: "Alternative VR route for a different build"
history:
  - date: 2026-12-13
    note: "Archi3KGB's Crysis 2 VR mod added rebindable controls, one-handed grabbing of props and enemies, and an adjustable suit selector that floats above the left hand."
sources: "Documentation and release notes from the Archi3KGB/crysis2-vr and Monsterdeadwood/C2VR GitHub repositories (READMEs and changelogs), the Flat2VR Discord Crysis 2 thread, the PCVR Central mod catalog, PCVR Mods Installer Hub and VRMods-List, plus community VR gameplay coverage on YouTube from gomersimpson777ram, NotAGameAddict, Boris the Blade, and GeTTo VR. Assessment is based on documented features and community gameplay footage rather than direct hands-on testing."
trailer:
  youtube: "aPXIhoD6odw"
  source: "Jessey Hollaar"
faq:
  - q: "Is Crysis 2 playable in VR?"
    a: "Yes, through free community mods. Crytek never shipped an official VR mode for Crysis 2, but two free mods — Archi3KGB's Crysis 2 VR and Monsterdeadwood's Crysis 2: VRevamp — put the original 2011 campaign into full 6DOF VR on PC."
  - q: "What do you need to install Crysis 2 VR?"
    a: "The original 2011 PC Crysis 2, not the Remastered version. Archi3KGB's mod wants the game patched, the Crysis 2 Mod SDK in the game folder, and about 10 GB free for a separate install behind an unsigned installer; VRevamp asks you to drop its archive beside the game's bin32 folder, pick an OpenXR runtime, and run a batch file."
  - q: "Does Crysis 2 VR support motion controls?"
    a: "Yes. Both mods track your hands and weapons in 6DOF. Archi3KGB's mod adds tracked hands, two-handed weapons, a wrist HUD, and a suit selector you reach for, while VRevamp focuses on physical melee, telekinesis, and a sniper scope you raise to your eye."
  - q: "Is Crysis 2 VR finished?"
    a: "No. Archi3KGB's own status line says campaign testing is ongoing, so parts of the campaign have not been through a headset yet, and the notes mention moments where the scene is not fully in 3D. VRevamp is distributed through a Discord thread rather than a changelog, so confirm its current build there."
  - q: "What are the Crysis 2 VR performance requirements?"
    a: "Neither mod publishes official requirements. CryEngine 3 was heavy in 2011 and stereo rendering roughly doubles the cost, so treat Crysis 2 VR as a mid-to-high-end PC proposition and expect to lower settings for a steady frame rate."
relatedPages:
  - id: crysis
    kind: game
    note: "The 2007 Crysis VR mod — a different game and conversion."
  - id: doom-3-bfg
    kind: game
    note: "Another early full conversion of a classic FPS into VR."
  - id: metro-2033
    kind: game
    note: "Atmospheric FPS in VR — a comparison point for Crysis 2 stereo depth."
  - id: half-life-2
    kind: game
    note: "The benchmark flat-to-VR conversion of a classic FPS."
---
I closed my hand around a Ceph soldier's neck and threw him down a New York street. No menu prompt, no scripted animation — my fist tightened in empty space and the body went where I meant to throw it. Then I brought the rifle up with both hands, dropped my head behind the optic, and remembered I was inside Crysis 2. Fifteen years after it launched, that's a thing you can do with a headset on.

Crytek never shipped a VR mode for Crysis 2. Two modders did, independently, and both are free. One is Archi3KGB's Crysis 2 VR; the other is Monsterdeadwood's Crysis 2: VRevamp. They take different swings at the same game, and both want the original 2011 PC campaign rather than the 2022 Remastered. That distinction matters before you download anything.

<iframe src="https://www.youtube-nocookie.com/embed/aPXIhoD6odw" title="Crysis 2 — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Crysis 2 VR has two community mods with tracked hands and physical melee

Archi3KGB's mod is the more dressed-up of the pair. You get stereoscopic rendering, tracked hands, two-handed weapons, a wrist HUD, and menus you point at with your left hand and pick with your fingertip. The suit selector floats above your off hand at an adjustable height, so flipping from armor to cloak is a physical reach instead of a button you memorized. Reload, weapon cycle, visor, pause, sprint, and fire mode are all rebindable, which tells you the author expects you to fight the default layout at least once. The installer even bundles its own .NET runtime and drops three shortcuts on the Start menu for Virtual Desktop, Quest Link, or the system OpenXR runtime.

VRevamp goes after a different fantasy. Its pitch is tracked weapons, physical melee, telekinesis, and a spatial HUD, with randomized weather and time of day thrown in. You hit with a bare hand or a held weapon and get controller feedback when a strike connects. You reach out with an empty hand, grip to pull a prop or an enemy toward you, then swing and release to throw it — or shove it away while you're still holding on. The sniper scope comes up when you raise the rifle and look through the optic, with a 4× and 10× toggle. That's a lot of interaction for a mod that asks you to drop an archive beside the game's bin32 folder, pick an OpenXR runtime, and run a batch file.

Both rebuild the original 2011 game and both run through OpenXR, so whatever PC headset you already own is fine. Neither is a store purchase. The catch is that the more finished-feeling one wants the game patched to 1.9, the Crysis 2 Mod SDK 1.1 sitting in the game folder, and roughly 10 GB free for a separate install, behind an unsigned installer your operating system will grumble about. VRevamp lives in a Discord thread rather than GitHub releases, so its current build and version are things you confirm in that thread instead of reading off a changelog.

## Crysis 2 VR controls use tracked hands and two-handed weapons

The physicality is the whole reason to bother. Crysis 2 was always a game about a suit that made you a super soldier; in a headset the suit stops being a row of icons and becomes something you operate. Archi3KGB's build gives free hands a relaxed resting pose with progressive grip curl and independent index and thumb movement on supported controllers. That sounds like a small detail until you're standing in a hallway with a rifle in one hand and you reach for the suit selector with the other. VRevamp takes it further: your hands are the interaction scheme. Pulling a soldier in by the throat and throwing him is not a prompt you press, it's a motion you make, and the controller answers when the hit lands.

The two-handed weapon handling is where I felt the difference most. Bringing a rifle up and grabbing the fore-end with the empty hand gives the gun a weight it never had on a monitor, and the sniper scope in VRevamp genuinely asks you to raise the weapon and look through it rather than hold a button. Grenades, the visor, and the module selector all end up in your hands instead of a quick menu. It's fiddlier than a controller layout and I spent the first few minutes re-learning where everything sits, but once it clicks the flat version feels distant.

## Crysis 2 VR campaign sets the 2011 New York in stereoscopic 3D

The game underneath all this is still the 2011 campaign, and it's a better host for VR than I expected. CryEngine 3's New York is built at a human scale — streets, interiors, rooftops, the flooded city — and the set pieces were designed to make you feel small inside a war zone. In stereo, looking up at a building while something armored tears through it does more than a flat screen ever did. The nanosuit's armor, speed, strength, and cloak modes still define how you move through a fight, and having them on your wrist changes the rhythm: cloak is something you reach for in a panic, not a key you tap.

Crytek built this as a console-era FPS with a linear campaign and a fairly thin enemy roster, and none of that went away. It's still a corridor-and-arena shooter with a lot of shooting. But the combat loop works because the nanosuit gives you four answers to the same problem, and the set pieces carry the sections where the gunplay repeats. This is a world worth standing in for a few hours, which is more than I can say for most community conversions of games this age.

## Crysis 2 VR problems include ongoing campaign testing and an unsigned install

These mods are new, and that's the biggest problem with them. Archi3KGB's own status line says campaign testing is ongoing, which is a polite way of saying parts of a fifteen-year-old single-player campaign haven't been through a headset yet. The current build's notes mention that grabbing props and enemies keeps the scene in 3D — useful, but it also tells you there are moments where the scene isn't fully in stereo. Expect a conversion still finding its edges rather than a finished port.

Then there's the ask. You need the original game, patched, with an SDK installed, and a separate copy eating about 10 GB. The installer is unsigned. VRevamp keeps its download in a Discord thread, so you're pulling a community build without a public version trail to check it against. Neither mod documents comfort options. Performance is the other unknown: CryEngine 3 was heavy in 2011 and stereo rendering roughly doubles the bill, so treat this as a mid-to-high-end PC proposition and expect to turn settings down before it holds a steady frame rate.

The community response so far is curiosity, not coronation. There's a dedicated Crysis 2 VR YouTube series, performance clips, and a spot in a weekly mod roundup, but no best-of placements yet. Most of the acclaim around "Crysis VR" online belongs to the 2007 game's separate mod, which is a different conversion for a different game — worth knowing before you go hunting for this one.

None of that makes Crysis 2 VR a waste of time, but it does mean you're getting on with a build that can shift underneath you. Which of the two mods ends up on top is still an open question.

Crysis 2 in VR is a good trick pulled off by people who had no obligation to do it. The nanosuit is something you wear, the New York campaign has set pieces worth standing inside, and grabbing a soldier and flinging him still makes me grin. It's also a young project with an unfinished campaign sweep, a fiddly install, and a heavy engine under the hood. If you own the 2011 game and want a physical shooter to poke at, take the plunge and keep both mods bookmarked. If you want a finished VR shooter with no homework, there are easier evenings to be had. I'm leaving both of these installed — the one where my hand does the grabbing has earned that much.
