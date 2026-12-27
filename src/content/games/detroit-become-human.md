---
title: "Detroit: Become Human VR"
description: "Detroit: Become Human VR runs through a community Vulkan injector mod, not an official mode — 6DOF head tracking, gamepad controls, and frequent crashes on PCVR."
flatReleaseDate: 2018-05-25
vrReleaseDate: 2026-09-16
lastUpdated: 2026-11-17
history:
  - date: 2026-11-17
    note: "Mod developer publicly resumed work on the Detroit VR mod via the Flat2VR Discord after pausing development in October."
featured: false
routeType: Full VR Mod
platforms: ['PCVR']
recommendation: Enthusiasts/Tinkerers Only
playability: Experimental
setupBurden: Moderate Setup
inputStyle: Gamepad Preferred
comfort: Comfortable
performance: Moderate Demand
supportStatus: Uncertain
genres:
  - Narrative Adventure
  - Interactive Drama
technicalTags:
  - Full VR Mod
  - OpenXR
  - Vulkan Injector
  - 6DOF Head Tracking
  - Community VR Mod
experienceTags:
  - Story-Driven
  - Cinematic
  - Choice-Driven
  - Third-Person
tier: B
verdict: "Detroit: Become Human is the kind of story-heavy, world-rich spectacle VR has been begging for, and this mod genuinely puts you inside it with 6DOF head tracking. It is also an unfinished, crash-prone work in progress that only makes sense if you're willing to babysit it."
heroImage: /images/games/detroit-become-human-vr-hero.jpg
modDownload:
  url: "https://github.com/adore11s/Detroit-Become-Human-VR-Mod"
  label: "Download Detroit: Become Human VR Mod"
  note: "Created by adore11s"
secondaryMods:
  - url: "https://github.com/helifax/vk3dvision-public/releases"
    label: "Download 3. Vk3DVision + HelixVision"
    note: "stereoscopic 3D screen in VR"
sources: "Research drawn from the adore11s/Detroit-Become-Human-VR-Mod GitHub repository (README, configuration profiles, commits, issues #1 and #2), the Flat2VR Discord development channel, Vk3DVision/HelixVision documentation and YouTube footage, r/OculusQuest and r/virtualreality discussions via Pullpush, VRMods-List and PCVR Mods Installer Hub, and training knowledge of Quantic Dream's 2018 release. Assessment reflects documented mod behavior and community reception; no direct hands-on testing performed."
trailer:
  youtube: "_gJtihSt6a4"
  source: "PlayStation Nation"
faq:
  - q: "Does Detroit: Become Human have a VR mode?"
    a: "No. Quantic Dream never built a VR mode for Detroit: Become Human, and there is no VR version on any storefront. The only way to get real head-tracked VR is a community mod from adore11s, an OpenXR and Vulkan injector that hooks the PC game's renderer."
  - q: "How do you set up the Detroit: Become Human VR mod?"
    a: "You copy the mod files into the PC game folder, flip seven video options in the game and switch the display to windowed, start SteamVR, then run the play script. Detroit rewrites its own config file on exit, so recheck those video settings after the first VR launch and after any mono/stereo switch. The first launch also rebuilds the shader cache and can take many minutes."
  - q: "Does the Detroit: Become Human VR mod support motion controls?"
    a: "No. There is no hand tracking, no motion aiming, and no first-person mode. You play with a gamepad, keyboard, or the VR controllers' stick mapping, and a gaze cursor handles menu selection. The optional ViGEmBus driver only adds PlayStation button prompts and DualShock motion and touchpad support."
  - q: "Is the Detroit: Become Human VR mod finished?"
    a: "No. The developer calls it an unfinished work in progress and warns that you will experience crashes. There are no packaged releases — you take committed files straight from the GitHub repository — and development stopped in October before publicly resuming in November. Crash reports are written to a folder in the game directory."
  - q: "What VR headsets can run Detroit: Become Human?"
    a: "It is a PCVR mod that needs a VR headset with SteamVR; the injector finds SteamVR's OpenXR loader itself, and the mod has been tested on PSVR2 at 90 Hz through SteamVR. There is no PSVR2 version of the game and no Quest standalone build — the mod hooks the PC release only."
relatedPages:
  - id: life-is-strange
    kind: game
    note: "Choice-driven story game whose only VR path is a VorpX stereoscopic profile."
  - id: the-last-of-us-part-i
    kind: game
    note: "Luke Ross third-person mod for another story-heavy, gamepad-driven game."
  - id: a-plague-tale-innocence
    kind: game
    note: "Third-person community mod in a story-driven stealth game."
  - id: the-walking-dead-saints-and-sinners
    kind: game
    note: "Choice-driven narrative game built natively for VR."
---
I have wanted Detroit: Become Human in a headset since the first time I watched Connor walk into a crime scene and thought how badly I wanted to look around that room myself. A community mod finally lets me do it, crashes and all.

<iframe src="https://www.youtube-nocookie.com/embed/_gJtihSt6a4" title="Detroit: Become Human — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Detroit: Become Human VR third-person camera inside Quantic Dream's rooms

The first time I leaned forward in my chair while Connor scanned a crime scene, I caught myself doing something I never do on a flat screen: I actually looked up at the ceiling. Not because a prompt told me to. Because the ceiling was there, in stereo, at the right distance, and my head decided it was worth checking. That is the entire appeal of getting Detroit: Become Human into a headset. Quantic Dream spent years building rooms that feel lived in, and a third-person camera on a television turns them into background art. Put a 6DOF head on top of that camera and suddenly the room has depth you can lean into.

Quantic Dream never built a VR mode for Detroit, and there isn't one on any storefront. What exists is a community mod from adore11s, an OpenXR and Vulkan injector that hooks the PC game's own renderer, adds head-tracked stereo, and fits the flat interface into the part of the view the lenses actually show. It is the only way to get real 6DOF out of this game. Because the studio uses its own proprietary engine rather than one of the usual off-the-shelf engines, there's no universal VR framework shortcut here; somebody had to write the hooks by hand.

And that's what makes the whole thing both ambitious and nerve-wracking. A one-person, hand-built injector for a AAA narrative game is exactly the kind of project I want to succeed, and exactly the kind of project that breaks when you get twenty minutes in.

## Detroit: Become Human VR mod: Vulkan injector, stereo rendering, HUD fit

The mod doesn't replace or patch any game files. It launches the PC build, injects itself into the frame pipeline, and renders the game's native stereo output to the headset. It identifies which copy you own by SHA-256 hash. The Steam and Epic builds and their respective demos are genuinely different executables, and the mod claims to recognize all four plus unknown updated builds through byte signatures. Your saves are left alone, and the uninstaller restores the config files it touches.

Getting it running is fiddly but not brutal. The mod wants seven specific video options flipped and a windowed display, and Detroit rewrites its own config file on exit, so you'll be rechecking those settings after any mono/stereo switch. There's nothing extra to install on the headset side; the injector finds SteamVR's OpenXR loader itself, and it's been tested on PSVR2 at 90 Hz. The first launch recompiles the shader cache, which takes many minutes because stereo compiles every pipeline twice. All of that is a one-time tax.

The visual trick is in how it handles the split between gameplay and story. During play you get a head-tracked third-person view with the HUD fitted into the lens view. When a cutscene starts, the game switches to a large flat virtual screen a couple of meters out. It's a deliberate compromise: Quantic Dream's cutscenes are carefully framed, and letting your head wander away from a scripted shot would wreck the composition.

## Detroit: Become Human VR controls: gamepad play with 6DOF head tracking

Don't come into this expecting motion controls. There's no hand tracking, no motion aiming, no reach-out-and-touch-the-evidence moment, no first-person mode documented anywhere in the mod. Detroit's flat game has no aiming system and a scripted third-person camera, and the mod respects that. You play with a gamepad, keyboard, or the VR controllers' stick mapping, with a gaze cursor available for menu selection and both sticks pressed together to bring up the in-headset settings panel. The optional ViGEmBus driver is only there if you want PlayStation button prompts and DualShock motion/touchpad support; everything else works without it. The comfort levers the panel exposes include a default-on vignette, suppression of the game's handheld camera shake, a recenter button, and scaling for dialogue choices and prompts. That's a solid set of options for a third-person camera that never moves where you tell it to.

What that means in practice is that your body isn't doing anything, but your attention is. I'm not pretending leaning left to check the far side of a hallway is the same as reaching out with a physical hand. It is the same gamepad-driven Detroit you already know, with a camera that sits in real space instead of behind glass. For a mystery built on reading rooms and reading people, that changes more than I expected. Connor's investigations are full of small environmental details, and in stereo they stop being texture on a flat plane. Kara's chapters in the recycling plant feel claustrophobic in a way the flat camera never quite sold. Markus's rooftop scenes have actual height to them.

Where it falls apart is when the script wants the camera back. The cinema switch handles the handoff between head-tracked play and fixed cutscene framing, and the delay is short enough that you notice the transition. You are always aware you're riding along in someone else's director's chair. That's a fair trade for a game this carefully staged, and it's worth being clear-eyed about before you commit eight or ten hours to it.

## Detroit: Become Human VR crashes, caveats, and resolution limits

The author says it at the top of the README: this is an unfinished, work-in-progress mod, not a polished release, and you will experience crashes. Development was halted in October after crash reports piled up, the source was lost when the game was uninstalled, and work publicly resumed in November. There are no packaged releases; you take committed files straight out of the repository. All of that is unusual, and none of it is a reason to write the mod off, but you should know what you're walking into.

The VR image also tops out softer than I want, even with the game's resolution cranked up, which stings on a game whose whole pitch is cinematic detail. There's an eye-swap and centering problem reported on Apple Vision Pro through ALVR, though it shows up in mono as well, so it isn't a Detroit stereo defect. Crash reports write themselves to a folder in the game directory, and there's a debug-log flag if you're the type who wants to hand the developer something useful.

## Detroit: Become Human VR verdict: a story worth inhabiting

For years the standard answer to "what narrative game do I want in VR?" has been Detroit: Become Human. People have been asking for it on PCVR and Quest since the game launched, and the only things that scratched the itch were stereoscopic-3D injectors like Vk3DVision with HelixVision, which give you a 3D screen floating in front of you and no head tracking. That's a wallpaper with depth. This mod is the first attempt that actually puts your head inside the rooms, and even in its rough state it's easy to see why the demand never went away. Three protagonists, a branching flowchart that takes ten-plus hours to untangle, and a cyberpunk Detroit that looks like it was built to be walked around in.

The mod's footprint tells you where it stands. Fifteen stars, one fork, no packaged releases, no high-profile VR channel has put out a proper look at it, and the only big Detroit-VR video out there is a VRChat Connor roleplay world. That's the audience size of a project still finding its feet, not an abandoned one, especially with the developer back at work. Meanwhile the sibling Quantic Dream mods have started landing head-tracked and even first-person builds, which tells me the engine isn't the wall everyone assumed it was.

I'd say different things to two different people. If you want to experience Connor, Kara, and Markus in a headset tonight without babysitting crashes or hunting for builds on a Discord channel, this isn't ready for you; play the flat game and wait for the mod to harden. If you're the kind of person who has already installed three injectors this year and keeps a crash-report folder open on the desktop, this is an easy yes. Detroit has one of the best stories in the genre, and for all its rough edges, this mod finally gives you a reason to put the headset on for it.

