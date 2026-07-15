// Data for the "Cult of the Office" bookmark set.
// Each entry pairs a FRONT face (quote) with its BACK face (episode context).
// Colors/paths are lifted 1:1 from the original print-ready HTML so the
// on-screen version matches the printable version exactly.

export const bookmarks = [
  {
    id: "creed",
    name: "Creed",
    color: "#8A8B4E",
    front: {
      quote: "I've been involved in a number of cults, both as a leader and a follower.",
      attribution: "CREED BRATTON",
    },
    back: {
      code: "S04E01",
      title: '"Fun Run"',
      desc: "Michael organizes a charity 5K after hitting Meredith with his car. Somewhere between mile one and the finish line, Creed volunteers this completely unprompted piece of his backstory.",
      iconPaths: [
        "M12 2a6 6 0 0 1 0 12 4 4 0 0 0 0 8",
      ],
      iconDot: { cx: 12, cy: 8, r: 1.4 },
    },
  },
  {
    id: "stanley",
    name: "Stanley",
    color: "#2B3A4A",
    front: {
      quote: "I want to own a decommissioned lighthouse. And nobody knows I live there.",
      attribution: "STANLEY HUDSON",
    },
    back: {
      code: "S07E09",
      title: '"WUPHF.com"',
      desc: "Amid the WUPHF launch chaos, Stanley is asked what he actually wants out of life. What follows is the most specific, least MLK-adjacent dream ever pitched in a conference room.",
      iconPaths: [
        "M9 21V9l3-6 3 6v12",
        "M9 21h6M6 21h12M3 12h2M19 12h2M5 8h2M17 8h2",
      ],
    },
  },
  {
    id: "ryan",
    name: "Ryan",
    color: "#C97B3D",
    front: {
      quote: "My cousin, Mufasa, was trampled to death by a pack of wildebeests.",
      attribution: "RYAN HOWARD",
    },
    back: {
      code: "S03E04",
      title: '"Grief Counseling"',
      desc: "Michael turns a dead-bird incident into a full grief-counseling circle. When the ball lands with Ryan, he offers up his cousin Mufasa's tragic safari ending, completely deadpan.",
      iconPaths: [
        "M4 18c2-4 4-4 6-4M14 18c2-4 4-4 6-4M2 14c3-6 8-8 10-8s7 2 10 8",
      ],
    },
  },
  {
    id: "oscar",
    name: "Oscar",
    color: "#7A2E2E",
    front: {
      quote: "Where would Catholicism be without the popes?",
      attribution: "OSCAR MARTINEZ",
    },
    back: {
      code: "S06E03",
      title: '"The Promotion"',
      desc: "Michael and Jim try out co-management. Oscar, asked for his professional opinion, instead builds an airtight historical case for why every system of power needs two people running it.",
      iconPaths: [
        "M12 3l2 4h5l-4 3 1.5 5L12 12l-4.5 3L9 10 5 7h5z",
      ],
    },
  },
  {
    id: "kevin",
    name: "Kevin",
    color: "#B23A2E",
    front: {
      quote: "I'm up the night before, pressing garlic and dicing whole tomatoes. I toast my own ancho chilies.",
      attribution: "KEVIN MALONE",
    },
    back: {
      code: "S05E24",
      title: '"Casual Friday"',
      desc: "The cold open, in full: Kevin lovingly narrates his once-a-year chili recipe on the walk in from the parking lot. It does not survive the trip to the break room.",
      iconPaths: [
        "M4 12a8 4 0 0 0 16 0v3a8 4 0 0 1-16 0z",
        "M9 6c0-1.5 1-2 1-3M14 6c0-1.5 1-2 1-3",
      ],
    },
  },
  {
    id: "dwight",
    name: "Dwight",
    color: "#A9762F",
    front: {
      quote: "I'm fast. Somewhere between a snake and a mongoose. And a panther.",
      attribution: "DWIGHT SCHRUTE",
    },
    back: {
      code: "S03E08",
      title: '"The Merger"',
      desc: "Toby casually mentions winning a race. Dwight cannot let this stand, and demands Pam time him running laps around the building — with a digital thermometer, since that's all she has on hand.",
      iconPaths: [
        "M3 16c4 2 6-4 9-4s5 5 9 3",
      ],
      iconDot: { cx: 19, cy: 9, r: 1.3 },
    },
  },
  {
    id: "andy",
    name: "Andy",
    color: "#5B7B8C",
    front: {
      quote: "Sorry I annoyed you with my friendship.",
      attribution: "ANDY BERNARD",
    },
    back: {
      code: "S03E13",
      title: '"The Return"',
      desc: "Michael finally snaps at Andy's relentless weekend-plan pitching. Andy's wounded, overly formal comeback is followed almost immediately by a hole punched clean through the wall.",
      iconPaths: [
        "M4 12l4-3-1 4 5-2-2 5 6-1-3 4",
      ],
    },
  },
  {
    id: "kelly",
    name: "Kelly",
    color: "#D6558C",
    front: {
      quote: "Sometimes I get so bored I just want to scream, and then sometimes I actually do scream.",
      attribution: "KELLY KAPOOR",
    },
    back: {
      code: "S08E16",
      title: '"After Hours"',
      desc: "During a hotel-conference-night love-quadrangle meltdown, Kelly steps back to offer this completely unbothered piece of self-awareness about her own emotional range.",
      iconPaths: [
        "M4 5h16v9H9l-3 3v-3H4z",
      ],
      iconExtra: { d: "M11 8v3M11 13.2v.1", strokeWidth: 2 },
    },
  },
];
