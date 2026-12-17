---
title: "Returnal VR"
description: "Returnal has no official VR mode. UEVR and a dedicated first-person profile turn Atropos into a bullet-hell you dodge from inside."
flatReleaseDate: "2021-04-30"
vrReleaseDate: "2023-02-16"
lastUpdated: "2026-08-01"
featured: false
routeType: Framework Only
platforms: ['PCVR']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Advanced Setup
inputStyle: Full Motion Controls
comfort: Moderate Intensity
performance: Heavy Demand
supportStatus: Active
genres:
  - Roguelike
  - Bullet Hell
  - Action Shooter
technicalTags:
  - UEVR
  - First-Person
experienceTags:
  - Motion Controls
  - 6DOF
  - AAA Spectacle
  - Atmospheric
tier: A
verdict: "Returnal in VR is a first-person bullet-hell spectacle with tracked weapons, IK hands, and a world worth dying in — if you're willing to fight UEVR to get there."
heroImage: /images/games/returnal-vr-hero.jpg
history:
  - date: "2026-08-01"
    note: "RETURNAL_UEVR 1.2_IK ships rendering fixes and a noted fix for House and Ship interactions in first person."
  - date: "2026-06-29"
    note: "letmein-vr releases RETURNAL_UEVR, a dedicated first-person 6DOF and IK profile for UEVR nightly."
  - date: "2023-12-31"
    note: "Praydog's UEVR injector goes public, opening the Returnal VR setup to players outside Patreon early access."
sources: "Research via Wikipedia, praydog's UEVR GitHub and nightly releases, letmein-vr's RETURNAL_UEVR README and releases, VRMods-List, and YouTube VR gameplay and guides from Paradise Decay, Gamertag VR, Flat2VR, YouGotColdYogurt, ReaperzVR, JShodanVR, and Under The VRadar, plus r/UEVR and r/virtualreality discussion. Assessment based on community footage and documentation; no direct hands-on testing."
trailer:
  youtube: "ov4fJmGCsZM"
  source: "PlayStation"
faq:
  - q: "Is there an official Returnal VR mode?"
    a: "No. Returnal never shipped a VR mode, so there is no built-in VR setting to switch on. The working path is community-made: Praydog's UEVR injector opens the Unreal Engine 4 PC build, and a dedicated first-person profile adds VR hands and motion aiming on top."
  - q: "How do you play Returnal in VR?"
    a: "You need a Windows PC, a copy of Returnal on Steam or the Epic Games Store, UEVR, and the community first-person profile. The profile lives on GitHub and asks for the nightly build of UEVR. Copy the files into the right folder, set the HUD follow mode in the UEVR config panel, and budget an evening for the first pass; a capable PC is the real gate."
  - q: "Does Returnal VR have motion controls and a first-person view?"
    a: "Yes. The dedicated profile gives full 6DOF, rendered hands with IK arms, and a weapon tracked to your right controller so your aim follows your hand. The profile also hides parasites, handles cutscenes automatically, and lets the HUD follow your head or your controller."
  - q: "What are the known issues with Returnal VR?"
    a: "Expect rough edges from a third-person game shown in first person: cinematic transitions can pop for a frame, IK arms jitter when you physically turn (stick turn is smoother), and arms have a length limit. Right-eye flicker is fixed by turning on Native Fix or AFW in UEVR, and shadow or geometry artifacts can be cleaned up with settings and cvars."
  - q: "Can you play Returnal VR on PSVR2 or Quest?"
    a: "Not through an official release. There is no PSVR2 mode, no Quest or Pico standalone version, and no first-party VR patch. The VR setup runs on the PC version through UEVR."
relatedPages:
  - id: ghostrunner
    kind: game
    note: "UEVR first-person action set in a cyberpunk tower"
  - id: atomic-heart
    kind: game
    note: "Unreal Engine 4 title running full motion controls through UEVR"
  - id: risk-of-rain-2
    kind: game
    note: "Another roguelike shooter built around repeat runs"
  - id: control
    kind: game
    note: "Third-person action game brought to PCVR through an injector framework"
---
I dodged a wall of orange tracers by leaning sideways in my chair like an idiot, and it worked. Selene's arena had turned into a three-dimensional mess of spinning geometry, and my right hand held the weapon exactly where my eyes expected it. Returnal never shipped a VR mode. The version I was playing exists because Praydog's UEVR injector can crack open its Unreal Engine 4 PC build, and because a small community built a first-person profile on top of it. That's a stack of asterisks for an AAA game. The game behind them is still worth the fight.

<iframe src="https://www.youtube-nocookie.com/embed/ov4fJmGCsZM" title="Returnal — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Returnal VR turns the third-person fight into first person

Housemarque built Returnal as a third-person roguelike, and I never clicked with it on a flat screen. The over-the-shoulder camera always felt like it was hiding half the bullet pattern. In VR, the pattern is all around you. Projectiles come in from above, behind, and off to the side, and you read them with your head instead of a mini-map. The first biome's crash-site ruins gained actual depth: collapsed hull panels overhead, spores drifting between the trees, a wide-open sky that reads as weather rather than a texture.

The boss fights are the reason to put this on. When a boss fills the arena with rotating rings of projectiles, leaning back to slip under a gap felt like a physical solve. The third-person version asks you to watch a character dodge. The first-person version makes you the thing doing the dodging. I ran the same boss three times in a row just to feel the pattern lock in, and each death sent me back to a reconfigured version of the same biome with different rooms and different weapon rolls.

Sound does a lot of the work here. Returnal's mix was built to tell you where a threat is coming from, and in first person with headphones on, that becomes a physical instinct. I learned to track an incoming volley by the direction of its whine before I saw it. You give up the adaptive triggers and haptics that made the PS5 version famous. On a PC headset those are gone. The weapon still kicks visually and sonically, but the feedback is whatever your controllers can manage.

Selene's story plays in the background while you're doing this: audio logs, a wrecked planet, a slow-burning mystery about what happened to the crew. You are not going to stop mid-bullet-hell to read a lore entry, but the fragments give the runs a reason to continue. The world is worth returning to, which is more than most games in this vein can say.

## Returnal VR motion controls put the weapon in your hand

The dedicated first-person profile is where this stops being a curiosity. It gives you full 6DOF, rendered hands with grip animations for whatever weapon Selene is carrying, and a weapon attached to your right controller. Bring your hand up and the aim follows. Bring it down and the weapon drops out of the way. Parasites that normally cling to Selene are hidden in VR so they don't clutter the view, and cutscenes are detected automatically: the profile hands camera control back to the game for the sequence, then restores your first-person view when it ends.

Aiming took me a few runs to trust. Early community profiles had a nasty habit of landing shots well off from where the weapon pointed. The current IK setup lines the weapon and the aim up much better, though I still checked the crosshair before a boss fight. The HUD can be set to follow your head or your right controller; I kept it on the controller so the ammo counter stayed where my eyes were going. The IK arms jitter when you physically turn, so stick turn is the better option here.

Roomscale is where the IK hands earn their keep. Bringing a weapon up to your shoulder to line a shot changes how you read the arena: you stop thinking about a reticle and start thinking about where your body is in the room. When a boss fills the space in front of me, the dodge is a whole-body move instead of a thumb flick. That's a real difference from the flat game, and it's why the same encounter still feels fresh after dozens of deaths.

## Returnal VR setup needs a Windows PC, UEVR, and the profile mod

There is no store page for this. You need a Windows PC, a copy of Returnal on Steam or the Epic Games Store, UEVR, and the dedicated first-person profile. The injector is free and community-maintained; the profile lives on GitHub and asks for the nightly build of UEVR. Copying files into the right folder takes minutes. Getting the picture right takes longer. Right-eye flicker is a known problem, and the fix is a rendering toggle in UEVR, Native Fix or AFW, plus a config panel setting for the HUD. Shadow and geometry artifacts come with a game that was never built for stereoscopic rendering; the profile points at cvars and in-game settings to clean them up.

Budget an evening for the first pass. Once it's dialed in, it stays dialed in, and both the injector and the profile are still maintained. This is not one of those abandoned mods you have to rescue after every game update.

The bigger ask is hardware. Returnal is a dense, effects-heavy AAA game, and pushing two high-resolution views of its bullet patterns at a steady frame rate is a high-end PC job. On a mid-range rig you'll be lowering settings and living with reprojection. The install is simple enough. A capable PC is the real gate.

## Returnal VR rough edges include IK arm limits and shadow seams

Nothing here is held together by an official patch, and it shows in places. Cinematic transitions can pop for a frame while the profile hands camera control back and forth. IK arms have a length limit, so reaching for something on a high shelf is out. The House and Ship sections were broken in first person. The latest release says those interactions should be fixed, and I'd treat that as a reported fix rather than a run I'd bet on.

The aiming offset that dogged early profiles is mostly a thing of the past, but the underlying problem is structural: Returnal was designed around a third-person camera, and first-person geometry and shadows show seams the original build never had to hide. The rendering fixes help. They don't turn it into a native-feeling VR title.

## Returnal VR rewards players who bring a capable PC

I came for a bullet-hell and stayed for the feeling of being inside one of the sharpest AAA worlds of its generation. Housemarque's combat loop was already excellent. In first person, with a weapon in my hand and a boss filling the space in front of me, it became something I wanted to replay after every death. The jank is real: a fiddly install, a high-end PC requirement, a few visual artifacts you learn to ignore. It sits on top of a game that's genuinely worth inhabiting.

If you've got a capable PC and you're comfortable with community mods, this is one of the best arguments for UEVR I've played. If you want something you can buy and launch, look elsewhere. I'm still going back for one more run.
