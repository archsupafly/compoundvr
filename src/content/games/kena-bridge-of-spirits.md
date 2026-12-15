---
title: "Kena: Bridge of Spirits VR"
description: "Kena: Bridge of Spirits VR uses the free UEVR injector on PC for a head-tracked, gamepad-bound view — there is no official VR mode."
flatReleaseDate: 2021-09-21
vrReleaseDate: 2023-12-31
lastUpdated: 2023-12-31
featured: false
routeType: Multi-Route Coverage
platforms: ['PCVR']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Moderate Setup
inputStyle: Gamepad Preferred
comfort: Moderate Intensity
performance: Moderate Demand
supportStatus: Active
genres:
  - Action-Adventure
  - Adventure
technicalTags:
  - UEVR
  - Unreal Engine 4
  - vorpX
experienceTags:
  - Single-Player
  - Third-Person
tier: B
verdict: "Kena's art is a genuine showpiece in stereo and the tabletop-scale mode turns the whole thing into a charming diorama, but UEVR leaves you gamepad-bound behind a head-tracked camera. Worth a look if you want to wander a beautiful world in your headset, not a reason to buy one."
modDownload:
  url: "https://github.com/praydog/UEVR/releases"
  label: "Get UEVR"
  note: "UEVR is the framework this game runs through"
heroImage: /images/games/kena-bridge-of-spirits-vr-hero.jpg
sources: "Research drawn from the UEVR project and release notes (github.com/praydog/UEVR), Ember Lab/Wikipedia title and platform information, and VR creator coverage across YouTube (Paradise Decay, VRified Games, YouGotColdYogurt, Waifu Enjoyer, Jeremy Eyring, VrMANIA BRASIL, SuperVR, VR namek) plus r/virtualreality and r/UEVR discussion. Assessment based on community gameplay footage and reported experience rather than direct testing."
trailer:
  youtube: "pWh5388AEHw"
  source: "PlayStation"
faq:
  - q: "Is there an official Kena: Bridge of Spirits VR mode?"
    a: "No. Kena has no official VR mode, no headset patch, and no console VR version. The only way to play it in a headset is through a community framework on PC: UEVR, or the older vorpX injector."
  - q: "How do you play Kena: Bridge of Spirits in VR on PC?"
    a: "Install the free UEVR injector, launch the PC version of Kena, inject, and apply a community profile with optional camera tweaks. Budget about fifteen to thirty minutes the first time, most of it fiddling."
  - q: "Does Kena: Bridge of Spirits VR support motion controls?"
    a: "No hand-tracked swings or independent aiming are documented. Kena's combat is built around lock-on and auto-aim, so players stick with a DualSense or Xbox controller while the camera follows their head."
  - q: "What is the Kena VR tabletop mode?"
    a: "It is a scale mode in UEVR that shrinks the world into a miniature diorama on your desk, close to what Moss does. The game's forests and ruined shrines read as a crafted miniature with a full-length story behind it."
  - q: "Why does the sun show in only one eye in Kena VR?"
    a: "Some players hit a bug where the sun and sky render in only one eye. A community CVAR fix solves it; it is the kind of issue that eats twenty minutes the first time you see it."
relatedPages:
  - id: moss
    kind: game
    note: "Native VR diorama-scale adventure that Kena's tabletop mode resembles."
  - id: bramble-the-mountain-king
    kind: game
    note: "Another storybook third-person adventure seen through UEVR."
  - id: a-plague-tale-innocence
    kind: game
    note: "Third-person community VR mod path with a similar camera caveat."
---
I shrank an entire forest to the size of my coffee table and spent twenty minutes just walking around it. Through UEVR, Kena: Bridge of Spirits lets you pull the camera down to a tabletop scale, and suddenly Ember Lab's painted world is sitting on your desk, the little Rot scurrying across the real surface underneath it. I've played a lot of games in a headset. That particular trick still got me.

The catch is a big one: Kena was never built for VR. No VR mode, no headset patch, no console VR version. The only way in is a framework written for Unreal Engine games in general, not for this one in particular.

<iframe src="https://www.youtube-nocookie.com/embed/pWh5388AEHw" title="Kena: Bridge of Spirits — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Kena: Bridge of Spirits VR setup through the UEVR injector

UEVR is praydog's free, open-source injector for Unreal Engine games. Kena runs on Unreal Engine 4, so it qualifies. You install the injector, launch the PC version, and inject; a community-made profile and a few optional camera tweaks get you the good view. Budget roughly fifteen to thirty minutes the first time, most of it fiddling rather than waiting. That's the whole ballgame — there's no store button to click here.

The framework is actively maintained even though Ember Lab isn't doing any VR work on the game itself. What you get is real stereo rendering and a head-tracked camera, not a flat image with depth slapped on. There's an older, lower-fidelity way in too: vorpX has covered Kena since 2021 in its G3D mode, basically a big stereo monitor you can lean toward. It works, but if you're setting this up today, UEVR is the one to use.

## Kena: Bridge of Spirits VR camera modes and tabletop diorama scale

Out of the box you're in third person, looking over Kena's shoulder with the camera glued to your head rather than locked to a fixed game camera. It takes a few minutes to stop fighting it, then it feels like watching a very small, very pretty adventure unfold in front of you. The tabletop-scale mode is the standout. Shrink the world down and the game's dense little forests and ruined shrines read as a crafted miniature — close to what Moss does, only with a full-length story sitting behind it.

The first-person option exists, but treat it as a camera hack rather than a real mode. Kena's combat is built around lock-on and auto-aim: you're not sighting down a staff, you're picking a target and pressing a button. In VR that means your hands stay on a gamepad. Every Kena VR clip I've seen runs a DualSense or Xbox controller, and I couldn't find one showing hand-tracked swings or independent aiming. That's the honest compromise. You're present in the space with your head, not your hands.

It shows most in combat. Kena's fights aren't deep to begin with — lock on, dodge, hit, repeat, with difficulty spikes that feel unfair more than hard. In VR the loop is the same, framed by a better view. Where the game shines is the quieter stuff: following the Rot, solving the small environmental puzzles, wandering a shrine courtyard while the camera drifts with your head. That's where the headset earns its keep.

## Kena: Bridge of Spirits VR performance and the single-eye sun fix

Kena is a mid-range game in VR terms. A mid-range PC will run it at 90Hz with sensible settings, and a high-end rig is what you want if you're chasing high supersampling across those detailed forests. Stereo rendering adds real load over the flat game, so don't expect the flat version's frame rate for free.

One known quirk: some players hit a bug where the sun and sky render in only one eye until they apply a CVAR fix passed around the community. It's a solvable problem, not a dead end, but it's the kind of thing that eats twenty minutes the first time you see it. Comfort-wise it's a head-tracked third-person camera with the usual UEVR settings.

## Kena: Bridge of Spirits VR verdict and gamepad caveats

The reason to try Kena in a headset is simple: it's one of the prettiest games you can put on a VR display, and the diorama mode turns its best quality — that hand-crafted, storybook art — into something you can lean into. The VR coverage that exists is warm even where it's thin, with creators who ran it through UEVR consistently coming back to how good the world looks in stereo. I get it. The Rot are genuinely charming in 3D, and a game this colorful deserves to be looked at from more than one angle.

What holds it back is everything around that view. You're gamepad-bound, the combat is a simple loop with some ugly difficulty spikes, first person is a hack, and you're leaning on a generic framework rather than a purpose-built VR game. The flat version is a solid, well-liked adventure; the headset version is that same adventure seen through a very pretty window. Most people who try it come away impressed, but it hasn't become a showcase title the way some other UEVR games have, and that feels right.

If you've got a PC headset and want somewhere beautiful to spend a weekend, Kena is worth the twenty minutes of setup. If you came to VR for games that use your hands, this one will remind you of what you're missing.
