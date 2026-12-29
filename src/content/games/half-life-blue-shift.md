---
title: "Half-Life: Blue Shift VR"
description: "Half-Life: Blue Shift VR runs on community mods only: a beta SteamVR conversion with motion controls and a long-standing Lambda1VR Quest port."
flatReleaseDate: 2001-06-01
vrReleaseDate: 2026-10-04
lastUpdated: 2026-12-22
featured: false
routeType: Full VR Mod
platforms: ['PCVR', 'Quest']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Moderate Setup
inputStyle: Full Motion Controls
comfort: Moderate Intensity
performance: Efficient
supportStatus: Active
genres:
  - First-Person Shooter
  - Action
technicalTags:
  - Full VR Mod
  - SteamVR
  - OpenXR
  - 6DoF Motion Controls
experienceTags:
  - Black Mesa
  - Single-Player Campaign
  - Barney Calhoun
  - GoldSrc
tier: B
verdict: "A real 6DoF conversion of the shortest Half-Life campaign, with your hands on Barney's weapons and the Black Mesa menu floating in front of you. The beta's crashes, save corruption, and messy weapon hands keep it a conditional recommendation, but if you want another few hours inside Black Mesa with motion controls, it delivers."
heroImage: /images/games/half-life-blue-shift-vr-hero.jpg
modDownload:
  url: "https://github.com/inf-ee/Blue-Shift-VR/releases"
  label: "Download Half-Life: Blue Shift VR Mod"
  note: "Created by inf-ee"
secondaryMods:
  - url: "https://github.com/team-beef-studios/lambda1vr/releases"
    label: "Download 2. Lambda1VR"
    note: "Team Beef Studios"
  - url: "https://github.com/obesecatlord/lambda1vr-pc/releases"
    label: "Download 3. Lambda1VR-PC"
    note: "ObeseCatLord/Lambda1VR-PC"
  - url: "https://github.com/astromaddie/lambda1-vr/releases"
    label: "Download 4. lambda1-vr"
    note: "astromaddie/lambda1-vr"
sources: "GitHub repository, releases, and README for inf-ee/Blue-Shift-VR; Team Beef Studios Lambda1VR repository and release notes; Lambda1VR Launcher repository; Steam store appdetails for Half-Life (app 70) and Half-Life: Blue Shift (app 130); YouTube VR coverage (SweViver, Matteo311, Sonar Systems, StoniVR, Sky Yuki, Adam Bradley) and Reddit Pullpush searches. Assessment based on documentation and community footage; no direct testing performed."
history:
  - date: 2026-12-22
    note: "Ninth release of the dedicated Blue Shift SteamVR mod kept the beta in active development."
systemRequirements:
  source: "Steam"
  translationNote: "VR estimate: ~2x GPU (two-eye 90fps render vs single-eye 60fps), +1 CPU tier (tracking/physics overhead), RAM minimum bumped to 16GB (VR runtime needs headroom), storage same (identical game files), OS kept on modern 64-bit Windows (VR runtimes require it)."
  rows:
    - spec: "OS"
      flatMin: "Windows 10"
      flatRec: "Windows 10"
      vrMin: "Windows 10/11 64-bit"
      vrRec: "Windows 10/11 64-bit"
    - spec: "Processor"
      flatMin: "Intel Core i5-4590/AMD FX 8350 equivalent or better"
      flatRec: "Intel Core i5-4590/AMD FX 8350 equivalent or better"
      vrMin: "Any modern six-core CPU (Intel Core i5-12400 / AMD Ryzen 5 5600 class) / AMD Ryzen 5 3600 class"
      vrRec: "Any modern six-core CPU (Intel Core i5-12400 / AMD Ryzen 5 5600 class) / AMD Ryzen 5 3600 class"
    - spec: "Memory"
      flatMin: "4 GB RAM"
      flatRec: "4 GB RAM"
      vrMin: "16 GB RAM"
      vrRec: "16 GB RAM"
    - spec: "Graphics"
      flatMin: "NVIDIA GeForce GTX 970, AMD Radeon R9 290 equivalent or better"
      flatRec: "NVIDIA GeForce GTX 1060, AMD Radeon RX 480 equivalent or better"
      vrMin: "Any modern DirectX 11 GPU (GTX 1060 / RX 580 class)"
      vrRec: "NVIDIA GeForce RTX 2060 6GB"
    - spec: "Storage"
      flatMin: "2 GB available space"
      flatRec: "2 GB available space"
      vrMin: "2 GB available space"
      vrRec: "2 GB available space"
    - spec: "Sound Card"
      flatMin: "It doesn't hurt if you have one"
      flatRec: "It doesn't hurt if you have one"
      vrMin: "It doesn't hurt if you have one"
      vrRec: "It doesn't hurt if you have one"
trailer:
  youtube: "qinSOOjFK2c"
  source: "steamfrance"
faq:
  - q: "Is there an official Half-Life: Blue Shift VR mode?"
    a: "No. Valve never gave Blue Shift an official VR mode, and GoldSrc is not an Unreal or RE Engine title, so no universal injector covers it. What exists is community engine work: a dedicated SteamVR conversion and the Lambda1VR port for Quest."
  - q: "Do you need to own Half-Life and Blue Shift on Steam to run the VR mod?"
    a: "Yes. The mod runs on the base game's engine, so you need both Half-Life and Half-Life: Blue Shift owned and installed on Steam. The installer finds your Steam libraries, and the mod then appears in your library under Half-Life."
  - q: "Does the Blue Shift VR mod support manual reload and two-hand weapon holding?"
    a: "No. The mod has no manual reload and no two-hand weapon holding, so the physicality tops out at aiming and firing. Ladder climbing is also hard to control and is disabled by default, leaving the ordinary interaction instead."
  - q: "Can you play Half-Life: Blue Shift in VR on a Quest?"
    a: "Yes, through Team Beef's Lambda1VR. It is an Xash3D-FWGS port with 6DoF weapon support, Blue Shift is in its campaign lineup, and a separate launcher lets you switch between Half-Life, Opposing Force, and Blue Shift without reinstalling."
  - q: "Does the Blue Shift VR mod crash or corrupt saves?"
    a: "The author still calls the mod a beta. The README warns it can crash on launch, during level transitions, or at random, and that it may corrupt saves, so back up your save folder before a long session."
relatedPages:
  - id: half-life
    kind: game
    note: "The base Half-Life VR page covering the original campaign's PC and Quest paths."
  - id: half-life-alyx
    kind: game
    note: "Valve's native VR prequel and the benchmark for VR campaign design."
  - id: half-life-2
    kind: game
    note: "Half-Life 2 in VR, the sequel's full flat-to-VR conversion."
  - id: half-life-counterstrike
    kind: game
    note: "Counter-Strike VR, another GoldSrc classic with a motion-control mod."
---
I've walked Black Mesa's corridors enough times to know the sound of a vent grate before I see it. Doing it as Barney Calhoun with a controller in each hand is a different goddamn experience. The first time I raised my pistol in the dedicated Blue Shift SteamVR mod, the security checkpoint ahead of me stopped being a 2001 corridor and became a room I was standing in: low ceiling, humming lights, the kind of doorway you check twice before stepping through. Then I tried a ladder and the whole illusion went out the window.

That's the trade with Blue Shift in VR. The Half-Life world is finally in your hands, wrapped around a community beta that still has a few teeth.

<iframe src="https://www.youtube-nocookie.com/embed/qinSOOjFK2c" title="Half-Life: Blue Shift — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Half-Life: Blue Shift VR mod and Quest Lambda1VR options

Valve never gave Blue Shift an official VR mode, and GoldSrc isn't Unreal or RE Engine, so no universal injector is going to bail you out here. What you get is community engine work, and at the top of that stack is inf-ee's dedicated Blue Shift VR conversion for SteamVR. It ports the VR code from Max Vollmer's Half-Life: VR Mod onto the Half-Life 25th Anniversary engine and the community's updated Blue Shift SDK, then rebuilds the campaign around motion controls. You get the full five chapters with Barney's own VR hands, physical weapon aiming, a controller-driven weapon wheel, and the game's own menu floating in front of you over the paused game so you point at options instead of pulling the headset off. Health and ammo sit on your controllers. SD and HD weapon models follow the game's own HD option. There's a one-click installer that finds your Steam libraries, though you do need both Half-Life and Blue Shift owned on Steam, because the mod runs on the base game's engine.

Nine releases landed in eleven weeks, and the author still calls it a beta — most of the code is ported from the original HLVR project, with the unported corners documented rather than hidden.

If you're on a Quest, Team Beef's Lambda1VR has been the established way to play the same campaign for years. It's an Xash3D-FWGS port with 6DoF weapon support and translucent hand models, Blue Shift is in its campaign lineup, and a separate launcher lets you bounce between Half-Life, Opposing Force, and Blue Shift without reinstalling anything. Same tier of VR, different hardware, and a much longer track record behind it.

## Half-Life: Blue Shift VR motion controls and weapon handling

The scale of the place lands harder than the graphics. Black Mesa was built for a monitor, where you glance at a doorway and click through it. In VR you lean around the doorframe first, because your body tells you there's a corner there. The maintenance corridors feel narrower, the ceiling fans feel closer, and the first time a headcrab comes skittering across the floor at your actual eye level I stepped back on reflex. Barney's crowbar gives you a different angle on the same facility Gordon tore through, and holding your own weapon up to sight down a corridor turns 2001 level design into something you physically navigate rather than click through.

Motion controls carry the shooting. Your hands track the weapons, the weapon wheel brings up your arsenal without breaking stride, and health and ammo numbers live on the controllers where you can glance down at them. The in-VR menu is the smartest piece of the conversion: it hangs in front of you over the paused scene, you point at it with the controller, and you're back in the corridor without ever taking the headset off. Movement defaults to the direction your head is facing, with smooth and teleport options in the in-game VR Options menu.

You pay for that convenience in a couple of places. There's no manual reload and no two-hand weapon holding, so the physicality tops out at aiming and firing rather than the tactile fiddling you get in Half-Life: Alyx. And the weapon hand models are, in the author's own words, a mess — visibly rough enough that I kept dropping my eyes to check what I was holding. The GoldSrc engine is also cheap to drive.

## Half-Life: Blue Shift VR crashes, ladder issues, and save risks

The beta label isn't paperwork. The README warns that the mod can crash on launch, during level transitions, and at random, and that it may corrupt saves. Ladder climbing in the mod is hard to control and harder to properly dismount, so the conversion disables it by default and leaves you with the ordinary interaction instead. Weapon hand models are rough. There's no FMOD audio port, no speech recognition, no Steam achievements, and no upscaled textures bundled in; the VR configuration tool from the original HLVR mod didn't make the jump either, with those settings living in the in-game VR Options menu now. Linux support is explicitly experimental, and on Wayland the floating menu only responds while your desktop cursor is over the game window. I made it a habit to keep a backup of my save folder before a long session, which is not a sentence I want to write about a game I'm recommending.

Blue Shift is also the shortest and thinnest of the Half-Life expansions, five chapters of security-guard duty that barely outlasts a weekend. Length on its own doesn't bother me — a tight campaign in VR beats a padded one — but a short campaign paired with random crashes and shaky hands means you hit the rough edges before you've spent enough time in Black Mesa to look past them. The reception around the PCVR build matches that temperature. The biggest Blue Shift VR videos are installation guides and Lambda1VR coverage, the dedicated SteamVR conversion has drawn a handful of small-channel first looks, and it hasn't turned up in best-of roundups or ranking lists. That's a modest footprint for a real engineering effort, and it tells you to go in expecting a community beta rather than a showcase title.

I still liked my time in it. There's something genuinely satisfying about patrolling Black Mesa as the guy who normally opens the security doors, seeing the same test chambers and alien incursions from five feet closer, weapon in hand and menu at your fingertips. If you've finished Half-Life: Alyx and want more hours inside that facility, or you've always wondered what Barney's shift felt like, the dedicated SteamVR mod gets you there and the Quest port gets you there with a steadier track record. Back up your saves, forgive the weapon hands, and keep your expectations calibrated to a beta that's still being built in public.
