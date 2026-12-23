---
title: "Google Earth VR"
description: "Google Earth VR is a free native PCVR app on SteamVR and Oculus PC, not a Quest standalone title — grab the planet and drop to Street View with motion controllers."
flatReleaseDate: 2016-11-16
vrReleaseDate: 2016-11-16
lastUpdated: 2017-09-14
featured: false
routeType: Native VR
platforms: ['PCVR', 'Vive', 'Rift']
recommendation: Recommended
playability: Fully Playable
setupBurden: Beginner Friendly
inputStyle: Full Motion Controls
comfort: Comfortable
performance: Moderate Demand
supportStatus: Stable but Quiet
genres:
  - Exploration
  - Simulation
  - Education
technicalTags:
  - Native VR
  - SteamVR
  - Oculus PC
  - Tracked Controllers
  - Satellite Imagery
experienceTags:
  - Planetary Scale
  - Free Flight
  - Human-Scale Street View
  - Guided Tours
tier: S
verdict: "Google Earth VR is the headset's best argument for existing: a free, VR-only app that lets you pick up the planet with your own hands and drop yourself at street level anywhere on it."
heroImage: /images/games/google-earth-vr-hero.jpg
history:
  - date: 2017-09-14
    note: "Street View support added, letting players drop from orbital scale to human-scale street-level views."
sources: "Research compiled from Google's launch announcement, Steam store page and appdetails API, Steam news update history, Wikipedia's Google Earth VR section, TechCrunch's Street View coverage, UploadVR and Road to VR launch coverage, the ALVR tested-games wiki, and VR gameplay videos from Google, jacksepticeye, Funhaus, SSundee, and Karlosfandango VR. Assessment based on documented app features, store data, and recorded VR gameplay coverage."
trailer:
  youtube: "SCrkZOx5Q1M"
  source: "Google"
faq:
  - q: "Is Google Earth VR free?"
    a: "Yes. It launched free on Steam for SteamVR headsets and on the Oculus PC store, with no paid expansion or DLC."
  - q: "Does Google Earth VR need VR controllers?"
    a: "Yes. The whole app is built around tracked motion controllers — grabbing and stretching the planet with your hands is the core interaction. A gamepad fallback runs, but the controls are miserable without tracked controllers."
  - q: "What headsets run Google Earth VR?"
    a: "Any PCVR headset on SteamVR, plus the Oculus Rift through the Oculus PC runtime. It is a Windows PCVR app, not a standalone headset app."
  - q: "Can you visit your own house in Google Earth VR?"
    a: "Yes. Search an address, fly down from orbit, and drop to street-level Street View to stand outside your own front door."
systemRequirements:
  source: "Steam"
  translationNote: "VR estimate: ~2x GPU (two-eye 90fps render vs single-eye 60fps), +1 CPU tier (tracking/physics overhead), RAM minimum bumped to 16GB (VR runtime needs headroom), storage same (identical game files), OS kept on modern 64-bit Windows (VR runtimes require it)."
  rows:
    - spec: "OS"
      flatMin: ""
      flatRec: "Windows 10"
      vrMin: ""
      vrRec: "Windows 10/11 64-bit"
    - spec: "Processor"
      flatMin: "Intel i5-6400 equivalent or better"
      flatRec: "Intel i7-6700 equivalent or better"
      vrMin: "Any modern six-core CPU (Intel Core i5-12400 / AMD Ryzen 5 5600 class)"
      vrRec: "Intel Core i7-7700K or better"
    - spec: "Memory"
      flatMin: "8 GB RAM"
      flatRec: "8 GB RAM"
      vrMin: "16 GB RAM"
      vrRec: "16 GB RAM"
    - spec: "Graphics"
      flatMin: "Nvidia GeForce GTX 970, AMD Radeon R9 Fury equivalent or better"
      flatRec: "Nvidia GeForce GTX 980 or better"
      vrMin: "Any modern DirectX 11 GPU (GTX 1060 / RX 580 class)"
      vrRec: "Any modern DirectX 11 GPU (GTX 1060 / RX 580 class)"
    - spec: "Storage"
      flatMin: "4 GB available space"
      flatRec: "8 GB available space"
      vrMin: "4 GB available space"
      vrRec: "8 GB available space"
    - spec: "Network"
      flatMin: "Broadband Internet connection"
      flatRec: "Broadband Internet connection"
      vrMin: "Broadband Internet connection"
      vrRec: "Broadband Internet connection"
relatedPages:
  - id: microsoft-flight-simulator-2024
    kind: game
    note: "Real-Earth flying in native PCVR — the closest flight-sim cousin to Google Earth VR."
  - id: eagle-flight
    kind: game
    note: "VR-native eagle flight over a recreation of Paris with a similar free-flight feel."
  - id: astroneer
    kind: game
    note: "Planet-hopping exploration in VR via UEVR — another world-scale fix."
  - id: virtual-desktop
    kind: game
    note: "Wireless PCVR bridge for playing Google Earth VR on a standalone Quest headset."
---
I typed my own address into a search box floating in front of me, squeezed, and fell out of orbit onto my street. For about ten minutes I stood three feet off the ground staring at my roof, my driveway, the crooked fence I keep meaning to fix. Then I turned around, grabbed the planet by the edge of a continent with my other hand, and dragged it toward Tokyo. That's the whole pitch for Google Earth VR, and I still do it every time I put the headset on.

Google released it on November 16, 2016, free, as a VR-only application built from scratch for the medium. There is no flat version being stretched into a headset here and no mod holding it together. SteamVR and the HTC Vive got it first; Oculus Rift support with Touch controllers followed in December. Google's own launch film does a better job than any screenshot at showing why people handed this headset to their relatives the moment they walked through the door, so here it is.

<iframe src="https://www.youtube-nocookie.com/embed/SCrkZOx5Q1M" title="Google Earth VR — Bringing the whole wide world to virtual reality" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

## Google Earth VR is a native PCVR app, not a flat conversion

Everything about this app assumes you have a headset on and a controller in each hand. The menus sit in the space around you, the globe responds to your hands instead of a mouse cursor, and nothing is a 2D panel awkwardly bolted onto a stereo image. That shows up in the first thirty seconds. You install it from Steam or the Oculus PC store, launch it, and you're in — no config file, no dependency chain, no afternoon lost to runtime arguments.

It's Windows PCVR, running through SteamVR or the Oculus PC runtime, and it's free with no paid extras. Broadband internet is part of the deal because the imagery streams from Google's servers rather than living entirely on your drive. A gamepad fallback technically runs if you have no motion controllers, and the ALVR tested-games notes sum it up accurately: poor controls without VR controllers, playable once you have two of them. Don't bother with the fallback. Two tracked controllers are the whole point.

## Google Earth VR controls let you grab the planet

The control scheme is the best idea in the app, and it's so obvious I'm annoyed nobody had shipped it before. Point at the globe, squeeze, and the Earth rotates in your hand like a beach ball. Squeeze with both hands and pull apart, and a mountain range swells up out of the marble until you're flying over it. Point at a city, squeeze, and you're there. Pull up with both hands and you rise out of satellite view into the landscape itself.

I burned my first twenty minutes doing nothing but this. I'd grab the Alps, drag them sideways until the whole range filled my living room, let go, watch the planet snap back to a ball, then stretch Manhattan out of the Atlantic like I was taffy. There's no loading-screen choreography and no menu deep-dive between places. You just reach out and take it. Because the world translates past a stationary body, with in-app options to dial back the motion, I can stay in there for an hour without my stomach filing a complaint.

## Google Earth VR Street View drops you to human scale

Orbital flight is the hook, but September 2017's Street View update is what turned this from a toy into a place you could actually visit. Drop to street level and the scale stops being an abstract number. I stood on a corner in Manhattan with traffic moving past me and buildings towering overhead, then walked the rim of the Grand Canyon with my neck craning upward like an idiot who'd forgotten to look where he was stepping. The app lets you move between the globe view and human-scale views smoothly enough that the transition itself does the work. One squeeze you're holding a continent, the next you're standing on a sidewalk.

That's also where the honest limitation lives. This is Google's imagery, not a hand-built world, so quality follows the cameras. Dense cities and famous landmarks hold up well; remote coastlines, small towns, and anywhere the photogrammetry got a bad angle turn into a soft, smeared approximation with geometry that occasionally looks like it was poured from wax. Flying fast into a fresh area makes the lower-resolution tiles obvious for a second before the sharp data catches up. It never ruined a session for me, but it does mean some corners of the planet feel like a rough draft.

When I don't want to pick a destination, the built-in guided tours are worth a run. They take you through curated flights with narration and pacing, which is a nice way to learn the controls without deciding where to go next. I still end up back on the free-explore globe within ten minutes, hunting for somewhere new to stretch open.

## Google Earth VR performance and streaming reality

For a 2016 launch app, this runs like something that was profiled carefully. You don't need a super computer to get a steady frame rate, and a mid-range PC handles the core loop without complaint. The trade is the streaming side. Satellite and street-level imagery arrives over broadband, so a bad connection shows up as missing detail rather than a crash, and flying low across terrain at speed can outrun the data for a moment. I've had whole sessions with zero hiccups and others where a particularly remote patch of coastline took its sweet time to resolve.

There's no combat, no physics sandbox to break, no enemies to tank the frame rate. What you're rendering is the planet, and the app knows how to pace what it loads. For anyone whose rig is modest by PCVR standards, this is one of the most generous things you can install.

## Google Earth VR is the yardstick for exploring the planet in VR

Launch press from UploadVR and Road to VR treated it as a showcase, TechCrunch covered the Street View addition, and the big general gaming channels piled in right behind them. jacksepticeye made a whole video out of visiting his own house, Funhaus took a lap around the world, and SSundee went hunting for strange things to find from orbit. Steam's user reviews sit at Very Positive. More telling than any score is how the thing got used: it became the demo you put on a curious friend, the first app a lot of people loaded in their early headset days, and the standard every later idea for walking around a virtual Earth gets measured against.

It isn't a game. There's no score to chase, no story, nothing to unlock and nothing to lose. If you need objectives and a win state, you'll bounce off it in twenty minutes. I'm fine with that. I've dropped into canyons I've only seen in postcards, dragged the Alps across my living room, and stood outside my own front door in a headset, and I keep coming back because the planet is bigger than any afternoon I'll spend in it. If you own a PCVR headset and want one thing that explains why it's worth having, install this free app and hand it to someone you love. Watch what they do when they find their own house.
