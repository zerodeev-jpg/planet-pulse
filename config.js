/**
 * Planet Pulse (@PlanetPulse247) site configuration.
 * Add new essays to the top of ARTICLES so they appear as the featured dispatch.
 * Replace each xPost.url with the direct link to that specific X post when you publish it.
 */

export const SITE = {
  brand: "Planet Pulse",
  tagline: "The fuller story behind the feed",
  description:
    "In-depth dispatches, field context, and full timelines behind our posts on X. Read here, follow the live updates on X.",
  author: {
    name: "Planet Pulse",
    initials: "PP",
    // Drop your profile photo into assets/avatar.jpg and set avatarUrl: "./assets/avatar.jpg"
    avatarUrl: "",
    handle: "@PlanetPulse247",
    handleBare: "PlanetPulse247",
    profileUrl: "https://x.com/PlanetPulse247",
    role: "Global dispatches",
    location: "Worldwide",
    bio: "Tracking the shifts shaping our planet across climate, science, energy, and world events. Short updates break on X; deeper context lives here.",
    joined: "24/7 Feed",
    stats: [
      { label: "Essays published", value: "09" },
      { label: "Topic desks", value: "04" },
      { label: "Feed cadence", value: "Daily" },
    ],
  },
  topics: ["All", "Climate", "Science", "Energy", "World"],
  // Two short X notes displayed in the profile bridge band
  recentNotes: [
    {
      id: "note-1",
      date: "Dec 21",
      text: "Breaking headlines tell you what happened in the last hour. Context tells you which trend quietly moved for the past five years.",
      url: "https://x.com/PlanetPulse247",
      replies: "42",
      likes: "618",
    },
    {
      id: "note-2",
      date: "Dec 14",
      text: "Grid storage capacity is often the missing paragraph in every renewable energy headline. Generation matters; keeping it overnight matters more.",
      url: "https://x.com/PlanetPulse247",
      replies: "29",
      likes: "484",
    },
  ],
  about: {
    headline: "A quiet archive for dispatches that start on X",
    lead: "Fast timelines are built for first alerts. Planet Pulse publishes full context here when a story deserves room beyond a single post.",
    paragraphs: [
      "Every essay begins as a breaking note, data point, or thread on @PlanetPulse247. When a story draws sharp questions in the replies or shifts faster than a short post can track, we publish the full briefing here.",
      "Nothing on this site runs ads, popups, or newsletter walls. The reading column stays calm, fast, and permanently linkable, and every article points straight back to X for live updates and discussion.",
      "If you arrived from a post on X and want real-time signals between longer dispatches, follow @PlanetPulse247 directly.",
    ],
    principles: [
      {
        title: "Signal over noise",
        detail: "Focused briefings built around verified context, primary numbers, and clear timelines.",
      },
      {
        title: "Connected to the live feed",
        detail: "Stories break on X first. Full essays expand the background and link back to ongoing updates.",
      },
      {
        title: "Built to stay readable",
        detail: "Plain HTML, generous margins, and a clean permanent URL for every dispatch.",
      },
    ],
  },
};

export const ARTICLES = [
  {
    number: "09",
    slug: "christmas-island-100-million-red-crabs",
    title: "Christmas Island turned red: 100 million crabs are on the march",
    excerpt: "On a tiny Australian island in the Indian Ocean, more than 100 million red crabs are marching from rainforest to sea — closing roads, crossing bridges built for them, and timing their spawning to the moon.",
    topic: "World",
    date: "Dec 25, 2026",
    readTime: "4 min read",
    featured: true,
    xPost: {
      date: "Dec 25",
      text: "🦀 Christmas Island is spending Christmas in RED.\n\nMore than 100 million red crabs are marching from rainforest to sea — roads closed, bridges built just for them.\n\nWould you drive through this? Full story in reply 👇 #ChristmasIsland #Nature",
      url: "https://x.com/PlanetPulse247/status/2136476916710355238",
      replies: "0",
      reposts: "0",
      likes: "0",
    },
    sections: [
      {
        id: "an-island-spending-christmas-in-red",
        heading: "An island spending Christmas in red",
        blocks: [
            { type: "p", text: "Christmas Island is living up to its name in the most literal way possible this week — except the colour of the season is not tinsel. It is crab red." },
            { type: "p", text: "On this tiny Australian territory in the Indian Ocean, more than 100 million red crabs have begun their annual migration from the rainforest to the sea, AFP reported in November, citing Parks Australia. The march was still reshaping daily life on Christmas Eve: the island's road access board reported on 24 December that crabs were still crossing roads, seven of 24 listed roads and tracks were closed, and male crabs had started walking back toward the forest." },
            { type: "p", text: "The whole island is just 135 square kilometres. It sits about 350 kilometres south of Indonesia and more than a thousand kilometres from the Australian mainland, which makes the scale of the spectacle even harder to picture: a red tide of land crabs, pouring through forest, across roads, over bridges and down to the shoreline, on one of the most isolated inhabited islands on Earth." },
        ],
      },
      {
        id: "rain-starts-it-the-moon-finishes-it",
        heading: "Rain starts it, the moon finishes it",
        blocks: [
            { type: "p", text: "The migration runs on two clocks. The first is the weather. Red crabs spend most of the year in burrows in the rainforest, and they wait for the first heavy rain of the wet season before setting off. This season, that movement began in mid-November." },
            { type: "p", text: "The second clock is the moon. Parks Australia says red crabs always spawn before dawn, on a receding high tide, during the last quarter of the moon. So the crabs are not just walking to the coast — they are racing a lunar deadline. If the rain comes too late, some crabs simply stay in their burrows and wait for the next month's window instead." },
            { type: "p", text: "For this season, the Christmas Island Tourism Association listed possible spawning dates of 4–6 November and 5–6 December 2026, with one more window still ahead on 2–3 January 2027, give or take a day either side. Each female can carry up to 100,000 eggs, released into the sea at the shoreline before dawn." },
        ],
      },
      {
        id: "roads-close-bridges-open",
        heading: "Roads close, bridges open",
        blocks: [
            { type: "p", text: "Humans on Christmas Island plan around the crabs, not the other way round. Sections of road close for part or all of the day during the peak migration, often at short notice. The Christmas Island Road Access Board — known, perfectly, as CRAB — publishes updates on which roads are shut, and drivers are warned to check before they travel." },
            { type: "p", text: "The island has also built for the migration. Crab bridges carry the animals over busy roads, and crossings in the road surface steer them underneath. The tourism association names Drumsite, Flying Fish Cove, Ethel Beach and Greta Beach as the easiest places to watch the migration and spawning." },
            { type: "quote", text: "“People travel from around the world to witness this incredible wildlife spectacle on Christmas Island.” — Chris Chartres, Parks Australia's Christmas Island National Park Manager" },
        ],
      },
      {
        id: "the-comeback-behind-the-spectacle",
        heading: "The comeback behind the spectacle",
        blocks: [
            { type: "p", text: "The most hopeful part of this year's march is what it says about recovery. Yellow crazy ants — an introduced species named for their frenetic behaviour when disturbed — had displaced an estimated tens of millions of red crabs by occupying their burrows. Conservation work to control the ants has seen the crab population rebound from around 50 million to more than 100 million." },
            { type: "p", text: "“That's a great sign the population is thriving,” Chartres told AFP. “Red crabs are the island's keystone species. They play a critical role in maintaining the health of the forest, so when the crabs are doing well, the whole ecosystem benefits.”" },
            { type: "p", text: "That keystone role is easy to underestimate. Red crabs eat fallen leaves, fruit, flowers and seedlings, and their burrowing turns and aerates the soil. Parks Australia describes them as a major determinant of the structure and composition of the Christmas Island forest — in other words, the crabs quite literally help decide what the rainforest looks like." },
        ],
      },
      {
        id: "why-the-world-watches",
        heading: "Why the world watches",
        blocks: [
            { type: "p", text: "Sir David Attenborough has described the red crab migration as among his all-time greatest television moments, and it is not hard to see why. Few wildlife events combine this much colour, this much movement and this much precision: tens of millions of animals, one small island, and a spawning appointment set by rain, tide and moon." },
            { type: "p", text: "There is also a quieter lesson in it. The migration looks unstoppable, but within living memory the population had been cut roughly in half by an introduced ant. The red carpet covering Christmas Island's roads this Christmas is not just a spectacle — it is evidence that sustained conservation work can bring a keystone species back." },
            { type: "p", text: "And the season is not over yet. With males already turning for home and another possible spawning window on 2–3 January, Christmas Island may start the new year the same way it is ending this one: in red." },
        ],
      },
    ],
  },
  {
    number: "08",
    slug: "star-siphoning-planet-atmosphere-hubble",
    title: "Hubble caught a star siphoning its planet's atmosphere",
    excerpt:
      "Gas escaping the young planet DS Tucanae A b is not blowing away into space. Hubble shows it streaming toward its star, trapped by the star's magnetic field in a process never seen before.",
    topic: "Science",
    date: "Dec 25, 2026",
    readTime: "4 min read",
    featured: false,
    xPost: {
      date: "Dec 25",
      text: "🚨 Hubble just caught a star siphoning its planet's atmosphere. Gas from DS Tucanae A b is streaming TOWARD its star at up to 400 km/s — trapped by its magnetic field in a never-before-seen 'magnetic siphoning'. 🔭 #Space #Hubble #Exoplanets",
      url: "https://x.com/PlanetPulse247/status/2136470375865233708",
      replies: "0",
      reposts: "0",
      likes: "0",
    },
    sections: [
      {
        id: "gas-flowing-the-wrong-way",
        heading: "The gas is flowing the wrong way",
        blocks: [
          {
            type: "p",
            text: "A young planet is losing its atmosphere — but the escaping gas is not blowing away into space. It is streaming back toward its star, and the star appears to be swallowing it.",
          },
          {
            type: "p",
            text: "Astronomers using the NASA/ESA Hubble Space Telescope announced the finding on 24 December 2026, with the study published in Nature Astronomy. NASA and ESA call it magnetic siphoning, and say it is a never-before-seen example of a magnetic star–planet interaction.",
          },
          {
            type: "p",
            text: "The planet is DS Tucanae A b, a warm, Neptune-sized world about 140 light-years from Earth. It orbits its young, Sun-like star, DS Tuc A, once every eight days, at a distance of less than 13 million kilometres — less than 8 million miles. That is far closer than Mercury orbits our Sun, and it puts the planet in the firing line of an active young star's winds and radiation.",
          },
        ],
      },
      {
        id: "a-puzzle-years-in-the-making",
        heading: "A puzzle years in the making",
        blocks: [
          {
            type: "p",
            text: "NASA's TESS satellite discovered DS Tucanae A b in 2019, when the planet crossed in front of its star and briefly dimmed its light. Because the planet sits so close to an active star, astronomers immediately saw it as a prime target for studying how atmospheres escape.",
          },
          {
            type: "p",
            text: "A team led by Leonardo dos Santos, an associate astronomer at the Space Telescope Science Institute, first observed the planet with Hubble in 2020. Hubble can see ultraviolet light, which let the team study the planet's upper atmosphere and track the motion of escaping hydrogen gas.",
          },
          {
            type: "p",
            text: "What they found did not match expectations. The hydrogen was streaming toward the star at between 100 and 400 kilometres per second — 60 to 250 miles per second. The team had expected the star's winds to push gas outward, away from the star, not inward. They also detected hydrogen both ahead of and behind the planet in its orbit.",
          },
          {
            type: "quote",
            text: "When I analyzed that data, I realized that there was something interesting happening, but we didn't know exactly what it was. With more observations came more questions. We spent a few years trying to make heads or tails of what we were observing. — Leonardo dos Santos, Space Telescope Science Institute",
          },
        ],
      },
      {
        id: "caught-by-magnetic-field-lines",
        heading: "Caught by the star's magnetic field lines",
        blocks: [
          {
            type: "p",
            text: "To explain the inward flow, the team compared their observations with models created by co-author Andres Presa of Leiden University in the Netherlands. The best explanation: the planet's escaping atmosphere is being trapped by the star's magnetic field lines and funnelled toward the star.",
          },
          {
            type: "p",
            text: "Like Earth, a star like DS Tuc A has north and south magnetic poles. But a young, active star is made of plasma, so its magnetic field is far messier. Some field lines loop from pole to pole, some form small loops on the surface, and others curve outward into space. If escaping gas travels inward far enough to meet those field lines, it can be captured and guided along them, splitting toward the star's magnetic poles.",
          },
          {
            type: "p",
            text: "As dos Santos put it, you need a strong atmospheric outflow from the planet to make its way inward until it intersects and is captured by the star's magnetic field. The gas then streams along those lines and is swallowed into the star.",
          },
          {
            type: "ul",
            items: [
              "Planet: DS Tucanae A b, a warm, Neptune-sized world.",
              "Orbit: once every eight days, under 13 million km from its star.",
              "Distance from Earth: about 140 light-years.",
              "Escaping hydrogen speed: 100–400 km per second, toward the star.",
              "Estimated loss: more than four Earth masses per billion years.",
            ],
          },
        ],
      },
      {
        id: "a-planet-that-could-be-stripped-bare",
        heading: "A planet that could be stripped to its core",
        blocks: [
          {
            type: "p",
            text: "The stakes for the planet are high. Researchers estimate it may be losing material at a rate of more than four Earth masses per billion years. The planet itself is less than 15 times the mass of Earth, so if that pace continued, its huge atmosphere could eventually evaporate completely, leaving only a dense, rocky core.",
          },
          {
            type: "p",
            text: "That fate is not certain. The evaporation rate is likely to slow as the star ages and becomes less active. And as light hydrogen escapes, the atmosphere that remains becomes richer in heavier elements, which are harder to strip away. The planet's future depends on a race between the star calming down and the atmosphere draining away — and Hubble has caught that race while it is still being run.",
          },
          {
            type: "p",
            text: "The bigger question is how common this is. The team now has a new Hubble programme to look for similar signs in other planetary systems. Co-author Parke Loyd, a research scientist at Eureka Scientific, says there are initial indications that many planets have escaping atmospheres, and that this might become a pattern.",
          },
          {
            type: "p",
            text: "If so, magnetic siphoning could be one of the hidden forces deciding what kind of planet survives a star's violent youth — whether a young world keeps its thick atmosphere, or ends up as a bare rock. For now, DS Tucanae A b is the first clear case of a star drinking its planet's air, one magnetic field line at a time.",
          },
          {
            type: "p",
            text: "Sources: NASA Science, “NASA's Hubble Telescope Spots Host Star Stripping Planet's Atmosphere” (24 Dec 2026); ESA/Hubble Science Release heic2615 (24 Dec 2026); study published in Nature Astronomy (Dec 2026).",
          },
        ],
      },
    ],
  },
  {
    number: "07",
    slug: "first-new-us-land-mammal-in-88-years",
    title: "A three-inch shrew rewrites the U.S. mammal map",
    excerpt:
      "The Miipʉvʉchi shrew is lighter than a nickel, known from only nine individuals, and the first new U.S. land mammal described from fresh specimens since 1938.",
    topic: "Science",
    date: "Dec 25, 2026",
    readTime: "4 min read",
    featured: false,
    xPost: {
      date: "Dec 25",
      text: "🚨 A mammal unknown to science was hiding in Colorado. The Miipʉvʉchi shrew is ~3 inches long, lighter than a nickel — and the first new U.S. land mammal found from fresh specimens since 1938. Only 9 have ever been found. 🌍 #Science #Wildlife #Colorado",
      url: "https://x.com/PlanetPulse247/status/2136461266726146368",
      replies: "0",
      reposts: "0",
      likes: "0",
    },
    sections: [
      {
        id: "unknown-to-science",
        heading: "Unknown to science, hiding in Colorado",
        blocks: [
          {
            type: "p",
            text: "A mammal unknown to science was hiding in the mountains of Colorado. It is about three inches long, weighs less than a U.S. nickel, and only nine individuals have ever been found.",
          },
          {
            type: "p",
            text: "Meet the Miipʉvʉchi shrew, pronounced “me-poo-vooch.” Scientists at the University of Colorado Boulder say it is the first new land mammal described in the United States from newly collected specimens since a Texas pocket mouse in 1938 — a gap of 88 years.",
          },
          {
            type: "p",
            text: "That detail matters. New mammal species are still recognised when DNA analysis shows that animals once grouped together are really separate species. This discovery was different: researchers collected an unfamiliar animal in the wild and eventually proved it belonged to a species nobody had described before.",
          },
        ],
      },
      {
        id: "found-by-accident",
        heading: "Found by accident, confirmed over 14 years",
        blocks: [
          {
            type: "p",
            text: "Ecologist Christy McCain was not searching for a new species. She was studying how Colorado mammals are distributed across elevations, and whether warming temperatures and changing rainfall are pushing them into new territory.",
          },
          {
            type: "p",
            text: "In 2012, seven unusually small shrews turned up in traps set for insects in the San Juan Mountains. Their skulls were paper-thin and only about half an inch long, with a long, pointed nose and distinctive teeth.",
          },
          {
            type: "p",
            text: "McCain returned in 2024 with traps designed for shrews and caught just two more. Across the region, her team has logged more than 125,000 trap nights and caught nearly 250 shrews in total. Only nine belonged to this mystery group.",
          },
          {
            type: "p",
            text: "Micro-CT scans of the skull and teeth, together with genome sequencing, finally confirmed that the animals formed a distinct species, Sorex miipuvuchi. Its name comes from the Ute word for “tiny,” chosen to recognise the Ute people and the history of the land.",
          },
        ],
      },
      {
        id: "smaller-than-a-nickel",
        heading: "Smaller than a nickel, confined to one mountain band",
        blocks: [
          {
            type: "p",
            text: "The Miipʉvʉchi shrew measures about three inches from nose to rump and weighs roughly 1.1 to 3 grams. Even the heaviest known specimen weighs less than a U.S. nickel, making it one of the smallest mammals known.",
          },
          {
            type: "ul",
            items: [
              "Known from only nine individuals.",
              "Found at just two sites on Haycamp Mesa, about 5.3 miles apart.",
              "Lives between roughly 7,600 and 8,500 feet in elevation.",
              "Likely has the smallest range of any mammal in Colorado.",
            ],
          },
          {
            type: "quote",
            text: "It's very inspiring to walk into the mountains of Colorado and find a species that no one knew existed.",
          },
        ],
      },
      {
        id: "big-warning",
        heading: "Why a tiny animal carries a big warning",
        blocks: [
          {
            type: "p",
            text: "A species found in only a few places can be harmed by a single local disturbance. The shrew's habitat is already facing rising temperatures, grazing pressure and wildfire. When researchers returned in 2024, a fire had swept through part of the study area only a week earlier. The shrews were still there, but a more intense fire could have a very different result.",
          },
          {
            type: "p",
            text: "Scientists still do not know the shrew's total population, its full distribution, or whether it is truly rare or simply extremely difficult to catch. More surveys are planned.",
          },
          {
            type: "p",
            text: "For now, the Miipʉvʉchi shrew is a reminder that the map of life is unfinished — even in one of the best-studied countries on Earth, and even among mammals. There could be more new organisms waiting in a favourite national park, or even a backyard.",
          },
          {
            type: "p",
            text: "Sources: University of Colorado Boulder (Dec. 15, 2026); McCain et al., Journal of Mammalogy (2026), DOI 10.1093/jmammal/gyag112.",
          },
        ],
      },
    ],
  },
  {
    number: "01",
    slug: "reading-global-shifts-beyond-the-headline",
    title: "Reading global shifts beyond the headline",
    excerpt:
      "Why breaking news compresses slow-moving planetary trends into sudden surprises, and how we separate signal from daily noise.",
    topic: "World",
    date: "Dec 18, 2026",
    readTime: "5 min read",
    featured: false,
    xPost: {
      date: "Dec 18",
      text: "Most major world stories do not start the morning they trend. They build quietly across supply chains, weather patterns, and policy drafts for months before the first headline hits.",
      url: "https://x.com/PlanetPulse247",
      replies: "148",
      reposts: "412",
      likes: "2.8K",
    },
    sections: [
      {
        id: "the-shift-in-tempo",
        heading: "Why fast feeds miss slow trends",
        blocks: [
          {
            type: "p",
            text: "A live timeline rewards immediacy. That makes it unmatched for first reports, satellite images, and rapid updates when events unfold across time zones.",
          },
          {
            type: "p",
            text: "The tradeoff is memory. When every alert replaces the one before it, a five-year shift in rainfall, shipping routes, or grid capacity can look like an overnight shock.",
          },
        ],
      },
      {
        id: "how-we-cover-stories",
        heading: "How Planet Pulse structures context",
        blocks: [
          {
            type: "p",
            text: "We pair rapid coverage on X with slower dispatches here. Each article gathers the baseline figures, timeline, and open questions that do not fit inside a scrolling feed.",
          },
          {
            type: "quote",
            text: "Breaking alerts tell you where to look. Background reading explains what actually changed.",
          },
          {
            type: "ul",
            items: [
              "Separate confirmed measurements from early projections.",
              "Show the multi-year baseline before quoting a single-day spike.",
              "Focus on the physical constraint driving the headline.",
              "Link straight back to @PlanetPulse247 for live follow-ups.",
            ],
          },
        ],
      },
      {
        id: "staying-in-the-loop",
        heading: "Following updates as they develop",
        blocks: [
          {
            type: "p",
            text: "Longer essays anchor the story, while the timeline keeps it current. Follow @PlanetPulse247 on X to catch the shorter daily updates and join the replies beneath each post.",
          },
        ],
      },
    ],
  },
  {
    number: "02",
    slug: "grid-storage-and-the-quiet-energy-bottleneck",
    title: "Grid storage and the quiet energy bottleneck",
    excerpt:
      "Solar and wind output keep setting records, yet the real test of modern power systems happens after sunset.",
    topic: "Energy",
    date: "Dec 09, 2026",
    readTime: "6 min read",
    featured: false,
    xPost: {
      date: "Dec 09",
      text: "Building daytime power capacity is only half the engineering problem. The regions moving fastest now are scaling batteries, transmission lines, and flexible demand together.",
      url: "https://x.com/PlanetPulse247",
      replies: "96",
      reposts: "305",
      likes: "1.9K",
    },
    sections: [
      {
        id: "beyond-peak-output",
        heading: "Beyond peak daytime output",
        blocks: [
          {
            type: "p",
            text: "Headlines routinely celebrate record midday generation. Grid operators care far more about the four hours right after sundown, when household demand climbs while solar generation drops to zero.",
          },
          {
            type: "p",
            text: "Utility-scale battery banks, pumped hydro, and inter-regional transmission links turn intermittent electricity into dependable baseload power.",
          },
        ],
      },
      {
        id: "transmission-matters",
        heading: "Wires move as slowly as permits allow",
        blocks: [
          {
            type: "p",
            text: "Hardware costs fell faster than permitting timelines. A solar array can go up in months while the high-voltage line connecting it to a major city sits in review for years.",
          },
          {
            type: "quote",
            text: "Clean generation wins the press release. Transmission and storage keep the lights on.",
          },
        ],
      },
    ],
  },
  {
    number: "03",
    slug: "what-ocean-surface-records-actually-measure",
    title: "What ocean surface records actually measure",
    excerpt:
      "A plain-language guide to sea-surface temperature anomalies, buoy networks, and why oceans store most of Earth's excess heat.",
    topic: "Climate",
    date: "Nov 28, 2026",
    readTime: "7 min read",
    featured: false,
    xPost: {
      date: "Nov 28",
      text: "Most climate charts focus on air temperature, yet the oceans absorb the overwhelming share of trapped heat. Tracking surface buoys explains coastal weather shifts months in advance.",
      url: "https://x.com/PlanetPulse247",
      replies: "84",
      reposts: "241",
      likes: "1.6K",
    },
    sections: [
      {
        id: "the-global-heat-buffer",
        heading: "The global heat buffer",
        blocks: [
          {
            type: "p",
            text: "Water holds far more thermal energy than air. That is why coastal cities experience milder swings than inland valleys, and why ocean heat charts move more slowly yet stay elevated longer.",
          },
          {
            type: "p",
            text: "Understanding the difference between a single regional marine heatwave and the global baseline keeps daily maps in proper perspective.",
          },
        ],
      },
      {
        id: "reading-the-buoys",
        heading: "How the measurement network works",
        blocks: [
          {
            type: "p",
            text: "Modern datasets combine drifting buoys, autonomous profiling floats, and calibrated satellite passes. Together they replace patchy ship-log readings with continuous worldwide coverage.",
          },
        ],
      },
    ],
  },
  {
    number: "04",
    slug: "how-satellite-constellations-changed-earth-observation",
    title: "How satellite constellations changed Earth observation",
    excerpt:
      "Daily high-resolution scans turned forests, ports, reservoirs, and glaciers into continuously readable records.",
    topic: "Science",
    date: "Nov 15, 2026",
    readTime: "4 min read",
    featured: false,
    xPost: {
      date: "Nov 15",
      text: "Ten years ago, checking a remote river basin or port corridor meant waiting weeks for a single clear pass. Today, small satellite fleets map change almost every day.",
      url: "https://x.com/PlanetPulse247",
      replies: "61",
      reposts: "194",
      likes: "1.4K",
    },
    sections: [
      {
        id: "from-snapshots-to-time-series",
        heading: "From snapshots to time series",
        blocks: [
          {
            type: "p",
            text: "Lower launch costs transformed orbital imagery from rare archival photographs into a daily measurement tool used by hydrologists, farmers, journalists, and emergency responders.",
          },
        ],
      },
      {
        id: "seeing-change-early",
        heading: "What daily coverage reveals first",
        blocks: [
          {
            type: "ul",
            items: [
              "Wildfire perimeters and smoke corridors updated across every pass.",
              "Reservoir shrinkage and snowpack retreat compared season over season.",
              "Port congestion and shipping lane rerouting visible from orbit.",
            ],
          },
        ],
      },
    ],
  },
  {
    number: "05",
    slug: "freshwater-infrastructure-and-quiet-adaptation",
    title: "Freshwater infrastructure and quiet adaptation",
    excerpt:
      "From leak detection to aquifer recharge, the practical projects helping growing cities stretch limited water supplies.",
    topic: "Climate",
    date: "Nov 02, 2026",
    readTime: "5 min read",
    featured: false,
    xPost: {
      date: "Nov 02",
      text: "Some of the highest-return climate upgrades are boring pipes and pressure sensors. Cutting underground leaks saves millions of liters before a single new reservoir is built.",
      url: "https://x.com/PlanetPulse247",
      replies: "53",
      reposts: "128",
      likes: "942",
    },
    sections: [
      {
        id: "fixing-the-baseline",
        heading: "Fixing losses before building new supply",
        blocks: [
          {
            type: "p",
            text: "Aging municipal networks routinely lose a sizable share of treated drinking water underground before it reaches a tap. Acoustic monitoring and targeted repairs deliver immediate gains at lower cost than major expansion.",
          },
        ],
      },
      {
        id: "storing-wet-years",
        heading: "Saving wet years for dry ones",
        blocks: [
          {
            type: "p",
            text: "As rainfall swings harder between floods and dry spells, managed aquifer recharge lets regions redirect surplus winter runoff into underground storage instead of concrete channels straight to the sea.",
          },
        ],
      },
    ],
  },
  {
    number: "06",
    slug: "the-geography-of-undersea-data-cables",
    title: "The geography of undersea data cables",
    excerpt:
      "Nearly all global internet traffic still rides glass fibers resting on the ocean floor, anchored to surprisingly narrow chokepoints.",
    topic: "World",
    date: "Oct 19, 2026",
    readTime: "4 min read",
    featured: false,
    xPost: {
      date: "Oct 19",
      text: "The cloud feels weightless until you look at a seabed cable map. Almost every international video call and payment still travels through fiber lines no thicker than a garden hose.",
      url: "https://x.com/PlanetPulse247",
      replies: "37",
      reposts: "162",
      likes: "1.1K",
    },
    sections: [
      {
        id: "physical-internet",
        heading: "The physical internet beneath the surface",
        blocks: [
          {
            type: "p",
            text: "Satellites fill vital gaps over oceans and remote regions, yet high-capacity subsea fiber cables carry the bulk of intercontinental data at far lower latency and cost per bit.",
          },
        ],
      },
      {
        id: "narrow-corridors",
        heading: "Why repair ships matter",
        blocks: [
          {
            type: "p",
            text: "When an anchor drag or seabed tremor snaps a cable, specialized repair vessels pull the line up from deep water and splice microscopic glass fibers back together in open sea.",
          },
        ],
      },
    ],
  },
];
