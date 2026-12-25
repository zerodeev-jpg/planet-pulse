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
      { label: "Essays published", value: "06" },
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
    number: "01",
    slug: "reading-global-shifts-beyond-the-headline",
    title: "Reading global shifts beyond the headline",
    excerpt:
      "Why breaking news compresses slow-moving planetary trends into sudden surprises, and how we separate signal from daily noise.",
    topic: "World",
    date: "Dec 18, 2026",
    readTime: "5 min read",
    featured: true,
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
