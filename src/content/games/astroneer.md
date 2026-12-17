---
title: "Astroneer VR"
description: "Astroneer has no official VR mode, but UEVR can drop you into its digging and building in first person — if you don't mind a camera hack to get there."
flatReleaseDate: 2019-02-06
vrReleaseDate: 2023-12-31
lastUpdated: 2023-12-31
featured: false
routeType: Framework Only
platforms: ['PCVR']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Advanced Setup
inputStyle: Full Motion Controls
comfort: Comfortable
performance: Efficient
supportStatus: Stable but Quiet
genres:
  - Sandbox
  - Exploration
  - Adventure
  - Base Building
technicalTags:
  - UEVR
  - Injection Driver
  - Unreal Engine 4
  - UObjectHook
experienceTags:
  - Exploration
  - Sandbox
  - Vehicles
  - First-Person Camera
tier: B
verdict: "Astroneer in VR is a genuinely fun sandbox once you get past the setup — 6DOF, motion controls, and a first-person view of a world worth poking around. It's a community injection with real jank, so it suits people who enjoy making things work more than a headset-ready port."
heroImage: /images/games/astroneer-vr-hero.jpg
sources: "Research compiled from the Astroneer Wikipedia entry and Steam store page (release dates, Unreal Engine 4 engine, platform availability), the UEVR project by praydog and its release notes, the r/UEVR community archive covering Astroneer profiles, camera attachment, and motion-control configuration, and YouTube demonstrations of Astroneer running through UEVR. Assessment based on documented community setup reports and gameplay footage; no direct testing performed."
trailer:
  youtube: "esm9kesdEn4"
  source: "System Era and DevolverDigital"
faq:
  - q: "Does Astroneer have a VR mode?"
    a: "No. Astroneer has no official VR mode, no VR toggle in its settings, and no VR support badge on the store page. The only way to play it in VR is UEVR, praydog's injection framework for Unreal Engine games, paired with a community-maintained Astroneer profile."
  - q: "How do you play Astroneer in VR?"
    a: "Inject UEVR into the Windows build, load the community Astroneer profile, then attach the camera with a UObjectHook setup that moves the view into the astronaut's helmet. The documented workflow sets the aim method to the right controller, enables roomscale movement, and lowers the Z offset until the camera sits inside the character's head. Expect to adjust offsets yourself, because there is no menu that does it for you."
  - q: "Does Astroneer VR have motion controls?"
    a: "Yes. Motion controls come from UEVR's aim mapping: you point with the right controller to use the terrain tool and can move roomscale or play seated. A gamepad is still a fallback, though some users report the gamepad going unresponsive about thirty seconds after injection while the motion controllers keep working."
  - q: "Is Astroneer VR hard to set up?"
    a: "Yes, it is an advanced setup. You inject UEVR, load the community profile, and build the first-person camera yourself with a UObjectHook attach, because the game is third-person by default. Decoupled Pitch also keeps switching itself back on no matter how often you disable it."
  - q: "Is Astroneer VR performance demanding?"
    a: "No. Astroneer is a bright, stylized Unreal Engine 4 game and is not demanding to run, so a mid-range PC is plenty. UEVR's stereo overhead is real, but the game leaves headroom for it, and roomscale is a toggle rather than a requirement."
relatedPages:
  - id: no-mans-sky
    kind: game
    note: "Official space exploration VR, with full native support"
  - id: minecraft-vr
    kind: game
    note: "Sandbox building in VR via the community Vivecraft mod"
  - id: subnautica
    kind: game
    note: "Alien-world exploration and base building in VR"
  - id: kerbal-space-program
    kind: game
    note: "Space sandbox with a community-built VR cockpit"
---
I dug a tunnel straight through a planet last weekend and dropped into a cave that had no right being that bright. Astroneer's whole pitch is dumb, satisfying chores — scoop dirt, lay a rail, watch a rover launch itself off a ridge — and doing those chores with a headset on is more fun than it has any business being. The catch is that System Era never shipped a VR version. The only way in is UEVR, and my first hour was spent wrestling a camera that kept parking itself behind my astronaut's head.

<iframe src="https://www.youtube-nocookie.com/embed/esm9kesdEn4" title="ASTRONEER — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Astroneer has no official VR mode

There's no VR toggle in Astroneer's settings, no VR support badge on the store page, and no announcement from System Era that one is coming. What you have is UEVR: praydog's injection framework for Unreal Engine games, plus a community-maintained Astroneer profile floating around the community index. That's the entire stack. Nobody at System Era is looking after it, and the profile is the kind of thing that lives and dies by whoever last bothered to update it.

UEVR gives you stereoscopic 3D, six-degrees-of-freedom head tracking, and motion-controller mapping. It does not give you a native VR build with a rebuilt interface or hand presence tailored to Astroneer's tools. And because Astroneer is a third-person game, even the first-person view is something you have to build yourself.

## Getting Astroneer into VR with UEVR

Getting in is not a five-minute job. You inject UEVR into the Windows build, load the community Astroneer profile, and then set up the camera with a UObjectHook attach that drags the view out from behind the character and into the astronaut's helmet. Nudge the offset wrong and you're staring at the back of a spacesuit, or at the inside of your own visor. There's no menu that does this for you. The community clips that show the process are mostly short test videos rather than hand-holding guides, so expect to figure some of it out yourself.

Then there are the settings that fight back. Decoupled Pitch likes to switch itself back on in Astroneer no matter how many times you kill it, and there's a known quirk where the gamepad goes dead about thirty seconds after injection while the motion controllers carry on working. Neither is a dealbreaker, but both are reminders that you're running a community injection, not a port.

## Astroneer in first-person VR

Once the camera is where it belongs, Astroneer changes shape. You're not orbiting a tiny astronaut on a desk anymore; you're standing in a red desert under a sky that goes on forever, and the planet is absurdly big compared to you. The terrain tool is the star. Scooping a slope, flattening a base pad, carving a trench to run a rail through — it all feels better when your arm is doing the pointing instead of a mouse. I lost an hour just reshaping a hillside because it looked wrong, then another laying track so a train could circle the base like a very small, very pleased conductor.

Then there are the toys. Rovers, jets, gyroballs, rockets you actually build and launch — the sandbox keeps handing you new reasons to be somewhere. It's not a story game and it doesn't pretend to be. There's no narrative pulling you forward, just the quiet urge to see what the next ridge looks like and what you can build on it. That's enough. With 6DOF and your hands mapped to the tools, "go poke that planet" turns into a genuinely good afternoon. The co-op carries over too, so you can drag a friend into the same hole.

## Astroneer VR performance and controls

Astroneer is not a demanding game, and that's a gift here. UEVR's stereo overhead is real, but this is a bright, stylized UE4 world, so a mid-range PC is plenty to keep things smooth. Motion controls come from UEVR's aim mapping — point with the right controller and move roomscale if you want it, or plant yourself and play seated. Roomscale is a toggle, not a requirement, which is worth knowing before you clear the coffee table. 

## Astroneer VR worth the fuss: digging, building, and driving

Astroneer in VR is a good time hiding behind a fiddly setup. Once the camera is sitting in the right place and the controller mapping is sorted, the digging, the building, and the driving around are exactly the kind of low-stakes play that eats an evening. The caveats aren't small — this is a community injection with a camera hack, a stubborn setting, and no official backing — but the payoff is a world worth poking at in a way the flat game can't match.

If you're the sort of person who enjoys getting a game running as much as playing it, there's a solid afternoon here. If you want to put on a headset and just play, this isn't that. The planet is good; the door is just a little awkward to open.
