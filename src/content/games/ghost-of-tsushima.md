---
title: "Ghost of Tsushima VR"
description: "GoTVR is a free first-person 6DOF VR mod for Ghost of Tsushima's Steam Director's Cut — motion-controlled katana and bow, VRIK, and an early-alpha bug list."
flatReleaseDate: "2024-05-16"
vrReleaseDate: "2024-05-16"
lastUpdated: "2026-12-06"
history:
  - date: 2026-12-06
    note: "GoTVR (GoTVRRelease-0.1) released — first-person 6DOF motion-control VR mod for the Steam Director's Cut."
featured: false
routeType: Full VR Mod
platforms: ['PCVR']
recommendation: Enthusiasts/Tinkerers Only
playability: Mostly Playable
setupBurden: Moderate Setup
inputStyle: Full Motion Controls
comfort: Moderate Intensity
performance: Heavy Demand
supportStatus: Active
genres:
  - Action-Adventure
  - Open World
technicalTags:
  - Full VR Mod
  - GoTVR
  - OpenXR
  - 6DOF Head Tracking
  - Motion Controls
  - VRIK
  - First-Person
  - Luke Ross R.E.A.L.
experienceTags:
  - Cinematic
  - Open World
  - Sword Combat
  - Exploration
tier: C
verdict: "GoTVR is the first version of Ghost of Tsushima that lets you wield the katana instead of steering Jin with a gamepad. It is an early alpha — tracking, graphics defaults and performance all need work — but the first-person samurai fantasy is finally here, and that changes the page. If you want stability, Luke Ross's R.E.A.L. conversion is still the fallback."
heroImage: /images/games/ghost-of-tsushima-vr-hero.jpg
modDownload:
  url: "https://github.com/YouBungy/GhostofTsushimaVR/releases"
  label: "Download GoTVR"
  note: "Created by AleLv (YouBungy)"
sources: "GoTVR GitHub releases and README (YouBungy/GhostofTsushimaVR, GoTVRRelease-0.1, 2026-12-06), the 0.1 release notes, LunchAndVR and NotAGameAddict coverage, and the r/virtualreality thread. Luke Ross R.E.A.L. sources: PCVR Central, the creator's Patreon (realvr), ReaperzVR guides. Steam appdetails for Ghost of Tsushima DIRECTOR'S CUT (appid 2215430). vrReleaseDate uses the PC Director's Cut launch (2024-05-16); the R.E.A.L. conversion followed later in 2024 and its exact day is unconfirmed."
relatedPages:
  - id: luke-ross-real-vr-guide
    kind: article
    note: "Setup, optimization, and download guide for R.E.A.L. VR"
  - id: luke-ross-real-vr-games
    kind: article
    note: "All 53 R.E.A.L. VR games ranked by release date"
---

The first time I drew the katana by hand in Ghost of Tsushima, I understood why the old VR version never quite landed. Luke Ross's R.E.A.L. conversion put me behind Jin in third person with a gamepad. GoTVR puts me in his body, with a sword in my hand. That is a different game.

GoTVR is a free, unofficial VR mod by AleLv (GitHub handle YouBungy), first released as a public alpha on December 6, 2026. It is a true first-person 6DOF OpenXR port of the Steam Director's Cut, with full-body VRIK, motion-controlled katana and bow, a wrist HUD, and a launcher that installs it without hand-editing game files. It is also an early build. The 0.1 release notes read like a bug log. Both things are true at once.

## What you're actually getting

GoTVR is the primary way to play now. It targets the Steam version of Ghost of Tsushima DIRECTOR'S CUT (appid 2215430) and only two retail builds, June 2026 (1053.9.0623.1807) and November 2026 (1053.9.1110.1020). The launcher checks the executable's PE timestamp, and an unrecognized build is not supported. You need an OpenXR runtime — SteamVR, Virtual Desktop/VDXR, or Meta/Oculus — and motion controllers. Run the game to the main menu once, quit, install through GoTVRLauncher.exe or the manual zip, then start the runtime and launch. F11 recenters. To switch between first-person motion mode and third-person gamepad mode, hold both controllers beside the headset and squeeze both triggers for three seconds.

The motion verbs are the point. You draw the katana from the hip sheath by hand, sheathe it, block, parry, and fight standoffs. You reach over your shoulder for an arrow, nock it, draw the string and release. Ghost weapons and Mythic techniques are mapped to gestures. Health and resolve live on your left wrist; prompts and enemy health bars sit in the world. Comfort options include a positional-tracking toggle, level camera, combat vignette and low-health warning. Native Stereo is the default renderer; AER is the alternate-eye performance mode; AFW is explicitly marked "DO NOT USE" in the 0.1 notes.

Luke Ross's R.E.A.L. conversion is still there, and it is still the stable choice for third-person/gamepad play. The two are separate injectors into the same executable, and no coexistence path is documented, so pick one. GoTVR is single-player only; keep it out of Legends.

## What works

Standing in the grass outside a Mongol camp, drawing the bow and actually aiming it changes the game's rhythm. The first-person camera and VRIK put Jin's body in your view, so a standoff is a duel rather than a cutscene with a prompt. Sword collisions with scenery work; a fast swing can break pots and doors. The wrist HUD keeps you out of menus. Iki Island is supported, and riding works. The whole story is playable in first person, which is more than the old version could offer.

Comfort is better than I expected for a first-person sword game. The level camera lets the headset own pitch and roll, the vignette is there for combat, and movement is smooth stick locomotion rather than forced room-scale acrobatics. The options are the right ones; a nausea-free session is not guaranteed.

The first standoff is the moment the mod sells itself. The camera holds the opponent, you draw, and the strike is yours rather than an animation you triggered. Riding through the golden fields and climbing to a shrine in first person is quieter but just as effective; the world was built to be looked at, and now you are standing in it. Iki Island's dens and duels use the same verbs, which matters if you finished the base story and want a reason to return.

## What doesn't work

This is an alpha, and the release notes say so. Sword tracking struggles during fast attacks; hits drop; the default graphics settings can break the game and need fixing in the ini; cutscene depth-of-field is applied incorrectly and some shots are framed for a flat camera. The opening training fight against Lord Shimura uses a different combat backend and feels less responsive than the rest. AFW rendering is noisy and slow. The launcher is unsigned, so Windows SmartScreen will warn you. A Quest 3 controller-input bug was opened and closed the same day, which tells you how early the compatibility work is.

Performance is the other wall. There is no independent benchmark yet, and the author's own collaborator says the base performance "needs work" on an RTX 4090. The shipped defaults aim at stability — 2208 per eye, a 58 fps cap, adaptive resolution off — and the launcher exposes OFXR frame generation and Cheeky Foveated DLSS as optional add-ons. You are on a high-end Nvidia card or you are not playing this at its best.

Two more limits. The mod is build-locked. A future Ghost of Tsushima patch will need a GoTVR update, and the June/November 2026 builds are the only supported ones. And it is a single-author project with a small Discord, a 17-star repo and no mainstream VR-press pickup as of this writing. Treat that as the alpha tax, paid knowingly. The scale is worth keeping in view. The biggest coverage video had under nine thousand views a day after release, the r/virtualreality thread had about five hundred upvotes, and the Discord was around twenty-five people when I checked. GoTVR is a real release, not a viral one. The README credits the other project's author for collision code and a Cyberpunk VR developer for contact code; this is a small scene building on itself.

A second project, endynamoo's TsushimaVR, also shipped this week. It is an MIT-licensed total conversion with its own combat and VR gestures. It is a different thing from GoTVR's vanilla-game port; do not install one expecting the other.

## Worth the headset time

GoTVR is the reason to return to Ghost of Tsushima in VR. The old version let you look at Tsushima; this one lets you stand in it with a sword. The alpha caveats are real — tracking, graphics defaults, performance, build lock — and they are why the tier stays at C for now. If you already own the Director's Cut, have a 4090-class PC and a weekend to tinker, install it and fight the first standoff. If you want the stable, third-person experience, Luke Ross's R.E.A.L. conversion is still there. It is unfinished, and it is the first version that feels like the game I imagined.
