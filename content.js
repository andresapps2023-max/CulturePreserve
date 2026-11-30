/* =========================================================================
   CULTURE PRESERVE — ALL SITE CONTENT LIVES HERE
   -------------------------------------------------------------------------
   Edit this file to change any words, stories, songs or links.
   You never need to touch app.js to add or remove content.

   STORY TYPES: "video", "interview", "article"
   - Newest story (by date) becomes the big lead on the home page.
   - "image" is the photo shown on cards and as the video poster.
   - "body" is a list of paragraphs. Special starts:
        "## Heading"   -> a subheading
        "> Quote"      -> a pull quote
        "- Item"       -> a bullet point (consecutive ones group into a list)
     You can use simple HTML inside text, e.g. <a href="...">link</a> or <em>.
   - "transcript" lines jump the video to that second when clicked.
   ========================================================================= */

window.SITE = {
  name: "Culture Preserve",
  tagline: "Music videos, backstage interviews and writing from the underground, kept on the record.",
  issue: "Fall 2026",

  about:
    "I film the shows most people hear about the week after: backyard sets, basement gigs, DIY spaces with one working light. Culture Preserve is where that work lives. If you have a song and an idea for a video, write to me.",
  email: "hello@example.com",
  links: [
    { label: "Instagram", url: "https://instagram.com" }
  ],
  copyright: "© 2026 Your Name. Used with each artist's permission.",

  /* Nav sections. "id" must match a story "type". Remove a line to hide it. */
  sections: [
    { id: "video", label: "Videos" },
    { id: "interview", label: "Interviews" },
    { id: "article", label: "Articles" },
    { id: "playlist", label: "Playlist" }
  ],

  /* Labels shown above story titles */
  typeLabels: {
    video: "Music Video",
    interview: "Interview",
    article: "Feature"
  },

  playlist: {
    title: "On Rotation",
    intro: "Songs I keep coming back to from the shows I film. Press one to start; it keeps playing while you read.",
    tracks: [
      { title: "Halo Static", artist: "Glass Pigeon", note: "The song a backyard kept singing after the power cut out.", src: "media/audio/glass-pigeon.mp3" },
      { title: "Low Orbit", artist: "MOTHWIRE", note: "Recorded under one strobe. Best heard in the dark.", src: "media/audio/mothwire.mp3" },
      { title: "Sugar Glitch", artist: "Sundae Riot", note: "Song two of every Sundae Riot set, when the pit starts.", src: "media/audio/sundae-riot.mp3" }
    ]
  },

  stories: [
    {
      id: "two-thousand-stickers",
      type: "article",
      artist: "Sundae Riot",
      date: "2026-10-20",
      title: "Two thousand stickers and a kitchen screen press",
      dek: "Sundae Riot print every piece of merch they sell in a friend's kitchen in Santa Ana. I spent an afternoon there before their Lot 9 show.",
      image: "media/photos/sundae-riot-4.webp",
      body: [
        "The press is bolted to a folding table between the fridge and the back door. Taz pulls each print by hand, and the stickers dry on a baker's rack that used to hold sheet pans. By the time I got there, two hundred fresh ones were curling at the edges.",
        "The rule is simple: crowd-surf once, get a sticker. They've given away more than two thousand this way, which means more than two thousand people have been carried over a crowd at a Sundae Riot show. Juno keeps count in the notes app on her phone.",
        "## Why it matters",
        "Most bands their size order merch online and wait three weeks. Printing it themselves means the design changes every month, and the sticker from a show is a record of being there. A few fans have started collecting the whole run.",
        "> If it came in a box from a website, nobody would care. It's warm when we hand it to you.",
        "I shot the session on the 35mm, mostly at f/1.8 because the only light was the window and the oven clock. The best frame is the rack, not the band."
      ]
    },
    {
      id: "sugar-glitch",
      type: "video",
      artist: "Sundae Riot",
      date: "2026-10-15",
      title: "Sugar Glitch",
      dek: "Sugar-rush synths, distorted 808s and a mosh pit that starts on song two.",
      location: "Laundromat after closing, Santa Ana",
      image: "media/photos/sundae-riot-1.webp",
      video: "media/video/sundae-riot-mv.mp4",
      credits: "Directed and shot by me · glitch effects done in-camera"
    },
    {
      id: "free-stickers-for-crowd-surfers",
      type: "interview",
      artist: "Sundae Riot",
      date: "2026-10-10",
      title: "Free stickers for crowd-surfers",
      dek: "Juno, Pix and Taz on ringtones, cops and a kitchen full of merch.",
      location: "Kitchen screen-print studio, Santa Ana",
      image: "media/photos/sundae-riot-4.webp",
      video: "media/video/sundae-riot-interview.mp4",
      transcript: [
        { t: 0, who: "Q", said: "How would you describe Sundae Riot to your grandma?" },
        { t: 4, who: "Juno", said: "Like a ringtone having a breakdown. She loves it, honestly." },
        { t: 10, who: "Q", said: "Your shows get wild. Is that planned?" },
        { t: 14, who: "Pix", said: "Every show should feel like the last one before the cops arrive." },
        { t: 21, who: "Q", said: "Tell me about the stickers." },
        { t: 24, who: "Taz", said: "Crowd-surf once, get a sticker. We've printed over two thousand in this kitchen." },
        { t: 31, who: "Q", said: "What's next?" },
        { t: 34, who: "Juno", said: "A mixtape, a van that runs, and a show in every city that'll have us." }
      ]
    },
    {
      id: "low-orbit",
      type: "video",
      artist: "MOTHWIRE",
      date: "2026-10-01",
      title: "Low Orbit",
      dek: "Cold synths, warm basslines, and a strobe light they bring to every gig.",
      location: "Abandoned bowling alley, San Gabriel Valley",
      image: "media/photos/mothwire-1.webp",
      video: "media/video/mothwire-mv.mp4",
      credits: "Directed and shot by me · one strobe, one fog machine"
    },
    {
      id: "strobe-lights-and-the-setlist",
      type: "interview",
      artist: "MOTHWIRE",
      date: "2026-09-30",
      title: "Strobe lights and the setlist that never stops",
      dek: "Vee and Rook on dancing in the dark and why the bass never stops.",
      location: "Load-in alley behind Basement on 4th",
      image: "media/photos/mothwire-5.webp",
      video: "media/video/mothwire-interview.mp4",
      transcript: [
        { t: 0, who: "Q", said: "Why play in the dark?" },
        { t: 4, who: "Vee", said: "People dance more when they can't see themselves. The strobe gives them permission." },
        { t: 10, who: "Q", said: "Your set has no gaps between songs. Why?" },
        { t: 14, who: "Rook", said: "If the bass stops, the spell breaks. So we just never let it stop." },
        { t: 21, who: "Q", said: "What gear could you not live without?" },
        { t: 24, who: "Vee", said: "A cheap synth from a pawn shop. It's out of tune in exactly the right way." },
        { t: 31, who: "Q", said: "Where can people catch you next?" },
        { t: 34, who: "Rook", said: "Basement on 4th in December. Bring earplugs and wear black." }
      ]
    },
    {
      id: "shooting-mothwire-in-the-dark",
      type: "article",
      artist: "MOTHWIRE",
      date: "2026-09-12",
      title: "Shooting MOTHWIRE in the dark",
      dek: "MOTHWIRE play with one strobe and a fog machine. Here's how I filmed a full set without adding a single light.",
      image: "media/photos/mothwire-5.webp",
      body: [
        "MOTHWIRE ask venues to turn the house lights off. Their whole show runs on one strobe and a fog machine they bought on Marketplace, and they don't want that changed for a camera.",
        "So I didn't change it. I shot the set at ISO 6400 on the a7 III with the 35mm wide open, and I timed the shutter to the strobe instead of fighting it. When the strobe fires, you get a frozen frame with hard shadows. When it doesn't, you get fog and a silhouette. Both are the band.",
        "## What worked",
        "- Exposing for the strobe hits and letting everything else fall to black.",
        "- Standing at the side of the stage, where the fog catches the light.",
        "- Leaving the gimbal at home. The handheld shake suits the music.",
        "## What didn't",
        "Autofocus gave up completely between flashes. I switched to manual focus, set to the mic stand, and let the band come to it.",
        "The <em>Low Orbit</em> video came out of that night. Every shot in it is lit by their strobe."
      ]
    },
    {
      id: "pedals-feedback-and-the-drive-home",
      type: "interview",
      artist: "Glass Pigeon",
      date: "2026-08-28",
      title: "Pedals, feedback and the 2 a.m. drive home",
      dek: "Ari, Dez and Mo on garages, noise complaints and a first EP.",
      location: "Green room, The Wavelength Room",
      image: "media/photos/glass-pigeon-4.webp",
      video: "media/video/glass-pigeon-interview.mp4",
      transcript: [
        { t: 0, who: "Q", said: "How did Glass Pigeon start?" },
        { t: 4, who: "Ari", said: "In my garage. Two pedals, a borrowed amp, and a lot of noise complaints." },
        { t: 10, who: "Q", said: "What's the sound you're chasing?" },
        { t: 14, who: "Ari", said: "We want it to feel like the song is happening underwater, and you're the only one who can hear it." },
        { t: 21, who: "Q", said: "Best show so far?" },
        { t: 24, who: "Dez", said: "A backyard in Bixby Knolls. The power went out and the crowd kept singing." },
        { t: 31, who: "Q", said: "What's next?" },
        { t: 34, who: "Mo", said: "A first EP this winter, and as many all-ages shows as people will book us for." }
      ]
    },
    {
      id: "halo-static",
      type: "video",
      artist: "Glass Pigeon",
      date: "2026-08-20",
      title: "Halo Static",
      dek: "Wall-of-fuzz guitars and whispered hooks from a garage near the 710.",
      location: "Rooftop of a parking structure, downtown Long Beach",
      image: "media/photos/glass-pigeon-1.webp",
      video: "media/video/glass-pigeon-mv.mp4",
      credits: "Directed and shot by me · Sony a7 III · edited in DaVinci Resolve"
    },
    {
      id: "the-backyard-that-kept-singing",
      type: "article",
      artist: "Glass Pigeon",
      date: "2026-08-02",
      title: "The backyard that kept singing",
      dek: "Halfway through a Glass Pigeon set in Bixby Knolls, the power went out. Nobody left.",
      image: "media/photos/glass-pigeon-1.webp",
      body: [
        "The show was in a backyard with an extension cord running from the kitchen. Around nine, someone plugged in a second fog machine and the whole block went dark.",
        "Glass Pigeon were in the middle of <em>Halo Static</em>. The amps cut out, the drum machine stopped, and for about two seconds there was no sound at all. Then the crowd kept singing the chorus, with nothing under it.",
        "## Forty people and one flashlight",
        "Somebody held up a phone light. Ari stepped off the patio into the grass and sang the next verse without a mic. Dez played a bass with no amp, which you could only hear if you stood next to him. It lasted maybe four minutes before the power came back.",
        "I got eleven frames of it. Most are blurry. One shows the whole yard lit by one phone, everyone facing the same way, mouths open on the same word.",
        "That's the photo I'd keep if I could only keep one. It's also why I started Culture Preserve: the best moments at these shows happen once, in a backyard, and almost nobody sees them."
      ]
    }
  ]
};
