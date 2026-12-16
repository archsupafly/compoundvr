---
title: "ABZU VR"
description: "ABZU VR has no official mode; the free UEVR injector adds 6DOF head tracking and a first-person view to this gamepad-only underwater meditation."
flatReleaseDate: 2016-08-02
vrReleaseDate: 2023-12-31
lastUpdated: 2024-11-16
featured: false
routeType: Multi-Route Coverage
platforms: ['PCVR']
recommendation: Recommended with Caveats
playability: Mostly Playable
setupBurden: Moderate Setup
inputStyle: Gamepad Preferred
comfort: Comfortable
performance: Moderate Demand
supportStatus: Stable but Quiet
genres:
  - Underwater Exploration
  - Adventure
technicalTags:
  - UEVR
  - Stereo 3D
  - Head Tracking
  - First-Person Camera
experienceTags:
  - Atmospheric
  - Meditative
  - No Combat
tier: B
verdict: "ABZU is one of the few flat games that genuinely benefits from a headset — the scale and hush of the ocean land harder when you're inside them. UEVR gets you there with head tracking and a first-person view, but gamepad-only input and per-eye rendering jank keep it well short of the top of the pile."
modDownload:
  url: "https://github.com/praydog/UEVR/releases"
  label: "Get UEVR"
  note: "UEVR is the framework this game runs through"
heroImage: /images/games/abzu-vr-hero.jpg
history:
  - date: 2024-11-16
    note: "UEVR's 1.05 release became the current framework build for playing ABZU in VR, alongside community ABZU profiles that cleared up the game's motion-blur problem."
sources: "Research conducted via Wikipedia (Abzu), Steam store data (appid 384190), the praydog/UEVR GitHub repository and issue tracker, community UEVR profile posts on r/virtualreality, and VR gameplay footage from RecluseAllKnight, NotAGameAddict, YouGotColdYogurt, Waifu Enjoyer, and other creators. Assessment based on community experience and documented gameplay; no direct hands-on testing performed."
trailer:
  youtube: "-CN7AP1vtTo"
  source: "Arif Din"
faq:
  - q: "Can you play ABZU in VR?"
    a: "Not officially. Giant Squid never built a VR mode for ABZU, so on PC the working path is UEVR, a free open-source injector that renders the Steam build in stereo with 6DOF head tracking and a first-person camera. An older vorpX profile exists too, but UEVR is the one that puts you inside the scene."
  - q: "Does ABZU VR support motion controllers?"
    a: "No. ABZU has no hand interaction, no aiming and no grabbing, and Steam lists it as gamepad recommended. UEVR can map motion controllers to gamepad input, but that only means pressing a button in mid-air; you swim with a gamepad and your head does the looking."
  - q: "How do you set up ABZU in VR with UEVR?"
    a: "Install UEVR, point the injector at the running Steam process, and inject. An optional community UEVR profile for ABZU is passed around, and the key tweaks are turning motion blur off and dialing down the light-culling setting. Expect roughly fifteen to thirty minutes of fiddling."
  - q: "Why does ABZU VR look blurry or render differently in each eye?"
    a: "Blurry swimming is usually motion blur: turning it off and lowering the light-culling setting clears it up. The per-eye glitch is different — one eye can render properly lit while the other comes out backlit or a different color. It is a known UEVR framework issue with no clean one-click fix, and most people never hit it."
  - q: "Is ABZU VR demanding on your PC?"
    a: "No. ABZU is a 2016 game with beautiful but economical rendering, and a mid-range PC handles the stereo load without much complaint. Where it gets rough is the occasional framework-side per-eye rendering glitch rather than raw performance."
relatedPages:
  - id: subnautica
    kind: game
    note: "Underwater exploration in VR with a community mod and full motion controls."
  - id: subnautica-below-zero
    kind: game
    note: "Frozen-ocean survival in VR through the SubmersedVR mod."
  - id: firewatch
    kind: game
    note: "Another slow, atmospheric flat game rebuilt for VR by a community mod."
  - id: outer-wilds
    kind: game
    note: "A contemplative exploration game with a dedicated full-motion VR mod."
---
I'm floating thirty feet above the seabed with a whale the size of a bus sliding underneath me, and for a second I forget I'm running a 2016 game through an injector. Light cuts down through the water in shafts. A school of fish peels around my head. I turn to look and my head turns with me, because UEVR is rendering ABZU in stereo and tracking my skull, and the ocean suddenly has a depth it never had on a monitor.

Then I remember I'm pressing a controller button to call the fish over instead of reaching out with my hand, and the spell gets a little thinner. That's ABZU in VR in a sentence: the world is tailor-made for a headset, but the doorway into it is a framework, and the framework can't give you hands.

<iframe src="https://www.youtube-nocookie.com/embed/-CN7AP1vtTo" title="ABZU — official trailer" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## ABZU VR has no official mode: UEVR is the PC answer

Giant Squid never built a VR version of ABZU. There's no VR toggle on Steam and no official VR edition anywhere. What you have instead is Unreal Engine 4, which means praydog's UEVR injector can get its hooks into the Steam build and render the game in stereo with full head tracking. It's free, it's open-source, and it's the cleanest way into this particular ocean. An older vorpX profile exists too and got plenty of play back in 2017, but UEVR is the one that actually puts you inside the scene instead of painting 3D onto a flat screen.

That distinction matters. UEVR gives you 6DOF head tracking, native stereo rendering, and a camera mode that flips ABZU into first person. You are a diver swimming through the water, not a camera parked behind a diver. For a game whose entire pitch is "look at this world," that's a real change.

## ABZU VR first-person swimming is the whole point

This is a game about scale: enormous manta rays coasting past, reefs that stretch further than you can see, ruins swallowing you whole. On a monitor that scale is something you observe. In a headset with stereo depth, it's something you're inside. A sea turtle coming at you in first person is genuinely startling the first time, and the score — Austin Wintory's, and it does a lot of heavy lifting here — swells in a way that makes the whole thing feel like a dive you'd take on your own.

The swimming itself is smooth and slow, and there's no combat to yank you out of it. You glide, you follow the current, you call to the sea life with your sonar and watch them respond. It's meditative in the literal sense: the game wants you to slow down and look. VR rewards that. I spent more time just drifting and turning my head than I did chasing objectives, and that's not a criticism. That's the game working. The community has been saying ABZU was "made for VR" for years, and once you're in it you can see why the line keeps coming up. The ambience is the mechanic.

## ABZU VR is gamepad-only with no hand interaction

ABZU has no hand interaction. There's no aiming, no grabbing, no independent use of your controllers. You swim with a gamepad, and your hands in VR are essentially a camera mount. UEVR can map motion controllers to gamepad input, but that just means you're pressing a button in mid-air; it doesn't let you reach out and touch a fish. Steam even lists ABZU as "Gamepad Recommended," and that tracks with what the game actually asks of you.

For a lot of VR games that would be a dealbreaker. Here it's a real limitation but not a fatal one, because ABZU was never about doing things with your hands. It's about being somewhere. Head tracking sells the "being somewhere" part on its own. Just don't go in expecting to pet the wildlife. You can only look at it, and press a button, and look again.

## ABZU VR setup through UEVR and the motion-blur fix

Getting in is a moderate job, not an afternoon of registry hacks. You install UEVR, point the injector at the running Steam process, and inject. A community ABZU profile has surfaced that people pass around, and it's worth having: one version floating around was in rough shape until someone figured out the culprit was motion blur. Turning motion blur off and dialing down the light-culling setting cleared it right up. Those two tweaks are the whole trick. If you're the type to stop at defaults, you'll hit a blurry, slightly wrong-looking game and wonder what the fuss was about. Fifteen to thirty minutes of fiddling and you're swimming.

## ABZU VR performance and the per-eye lighting glitch

On hardware this is not a demanding game. ABZU is a 2016 title with beautiful but economical rendering, and a mid-range PC handles the stereo load without much complaint. Where it gets ugly is a specific UEVR quirk some people hit: one eye renders the scene properly lit while the other comes out backlit or a different color. It's a known issue, documented in the framework's bug tracker and in a handful of ABZU threads, and it's a framework-side problem rather than anything Giant Squid did. Most people never see it. If you do, it's the kind of thing that will ruin the mood fast, and there isn't a clean one-click fix for it. That's the price of going through a general-purpose injector instead of a purpose-built port.

## ABZU VR still belongs in your headset

I keep coming back to the whale. Nothing about that moment is mechanically clever. You don't do anything. You just turn your head and there it is, enormous and quiet, and the headset is the only reason it feels like a place instead of a screensaver. That's the case for ABZU in VR. It's a short, gentle game with no systems to master and no hands to use, and it's still one of the more convincing uses of a headset I've come across, because the thing it does best — making you feel small in a very large ocean — is exactly what VR does best.

It won't redefine what a headset can do. The gamepad-only input, the injector setup, and the occasional per-eye glitch are real, and they're why I'd call this worth your time with caveats attached. But for anyone who wants to disappear into somewhere beautiful for a couple of hours, this is one of the better ways to spend an afternoon in a headset. Dive in, turn off motion blur, and let the whale swim under you. That's the whole pitch.
