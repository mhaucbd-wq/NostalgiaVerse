import type { Quiz } from "./types";

export const quizzes: Quiz[] = [
  {
    slug: "global-childhood-mix",
    title: "The Global Childhood Mix",
    description:
      "Six questions about games, school rituals and objects from different countries. Every answer includes a little cultural context.",
    category: "Global childhood comparisons",
    featured: true,
    questions: [
      {
        id: "global-1",
        prompt: "Which game is traditionally associated with a feathered shuttle kept in the air with the feet?",
        options: ["Jianzi", "Conkers", "Carrom", "Four-square"],
        correctIndex: 0,
        explanation:
          "Jianzi (毽子) is a shuttle-kicking tradition remembered in China and in Chinese communities worldwide.",
      },
      {
        id: "global-2",
        prompt: "In gully cricket, what usually decided the exact boundary?",
        options: [
          "A printed rulebook",
          "The available street and the players’ house rules",
          "A professional umpire",
          "The brand of the bat",
        ],
        correctIndex: 1,
        explanation:
          "Walls, gates, trees and parked objects became part of a local rulebook negotiated by the players.",
      },
      {
        id: "global-3",
        prompt: "Which of these is a school-desk game rather than an outdoor game?",
        options: ["Lagori", "Kanamachi", "Notebook noughts and crosses", "Gilli danda"],
        correctIndex: 2,
        explanation:
          "Notebook games turned the back page into a tiny pitch, grid or championship table.",
      },
      {
        id: "global-4",
        prompt: "What is the common purpose of a lattu, a diabolo and a spinning top?",
        options: ["Spinning and balance play", "Card collecting", "Team running", "Word puzzles"],
        correctIndex: 0,
        explanation:
          "All three are spinning toys, though their forms, sounds and cultural traditions differ.",
      },
      {
        id: "global-5",
        prompt: "Which statement best describes childhood traditions within one country?",
        options: [
          "Everyone plays exactly the same games",
          "Only city childhoods matter",
          "They can vary by region, language, family and generation",
          "They never change",
        ],
        correctIndex: 2,
        explanation:
          "NostalgiaVerse records regional and family variation rather than treating one experience as universal.",
      },
      {
        id: "global-6",
        prompt: "What did a video-rental shop visit often add to the experience of choosing a game?",
        options: [
          "A guaranteed high score",
          "A social ritual of browsing and negotiating a choice",
          "A permanent copy of the game",
          "An online leaderboard",
        ],
        correctIndex: 1,
        explanation:
          "The shop, the cases and the family negotiation were as memorable as the game itself.",
      },
    ],
  },
  {
    slug: "bangladesh-playground-days",
    title: "Bangladesh: Playground Days",
    description:
      "A short quiz about kanamachi, dariabandha, marbles, school desks and seasonal memories.",
    category: "Traditional game identification",
    countryCode: "BD",
    featured: true,
    questions: [
      {
        id: "bd-1",
        prompt: "Kanamachi is most closely associated with which kind of play?",
        options: ["Blindfold catching and calling", "A board game", "A card game", "A swimming race"],
        correctIndex: 0,
        explanation:
          "Kanamachi is remembered as a courtyard catching game with calls, responses and locally agreed boundaries.",
      },
      {
        id: "bd-2",
        prompt: "What is a lattu?",
        options: ["A spinning top", "A lunchbox", "A paper boat", "A school bag"],
        correctIndex: 0,
        explanation:
          "A lattu is a spinning top, remembered in Bangladesh and in related forms across South Asia.",
      },
      {
        id: "bd-3",
        prompt: "Why does NostalgiaVerse ask for a region with a memory?",
        options: [
          "To publish an exact address",
          "To recognise that childhood experiences vary within Bangladesh",
          "To rank one region above another",
          "To collect precise location data",
        ],
        correctIndex: 1,
        explanation:
          "A broad region adds useful context. Precise private locations and addresses should never be published.",
      },
      {
        id: "bd-4",
        prompt: "Which item belongs most naturally in a school pencil-box collection?",
        options: ["A geometry compass", "A fishing net", "A cricket boundary rope", "A river ferry"],
        correctIndex: 0,
        explanation:
          "Compasses, erasers, pens and pencils are classic pieces of school-desk material culture.",
      },
      {
        id: "bd-5",
        prompt: "How should a risky childhood water memory be presented on the platform?",
        options: [
          "As a challenge to repeat",
          "As a tutorial",
          "As personal history with context, not a recommendation",
          "As a competition",
        ],
        correctIndex: 2,
        explanation:
          "Water stories belong to cultural memory. They must not become instructions, dares or unsafe challenges.",
      },
    ],
  },
  {
    slug: "1990s-nostalgia-check",
    title: "1990s Nostalgia Check",
    description:
      "Guess the technology, toy and after-school rituals of the 1990s.",
    category: "1990s nostalgia",
    decadeSlug: "1995-1999",
    featured: true,
    questions: [
      {
        id: "90s-1",
        prompt: "Which sound is most associated with getting online in many 1990s homes?",
        options: ["A dial-up modem handshake", "A silent touchscreen", "A voice assistant", "A wireless charging chime"],
        correctIndex: 0,
        explanation:
          "Dial-up modems made connecting to the internet a noisy, memorable household event.",
      },
      {
        id: "90s-2",
        prompt: "What was a common way to choose a film or game for the weekend?",
        options: [
          "Streaming it instantly",
          "Visiting a rental shop",
          "Asking a voice assistant",
          "Downloading it to a tablet",
        ],
        correctIndex: 1,
        explanation:
          "Rental shops turned choosing into a social outing with cases, shelves and a membership card.",
      },
      {
        id: "90s-3",
        prompt: "Which pairing was especially characteristic of late-1990s play?",
        options: [
          "Collectible toys beside established outdoor games",
          "Only online games",
          "No playground games",
          "Only virtual-reality headsets",
        ],
        correctIndex: 0,
        explanation:
          "Collectible cards, virtual pets and new consoles sat alongside long-running playground traditions.",
      },
      {
        id: "90s-4",
        prompt: "Why were instruction booklets often treasured?",
        options: [
          "They were part of the game’s physical ritual and design",
          "They contained every cheat code",
          "They were always digital",
          "They replaced the need for a screen",
        ],
        correctIndex: 0,
        explanation:
          "Manuals, maps and posters were part of the material culture of physical game ownership.",
      },
    ],
  },
  {
    slug: "2000s-after-school",
    title: "2000s: After the Last Bell",
    description:
      "School bags, messenger statuses, handheld games and the changing journey home.",
    category: "2000s nostalgia",
    decadeSlug: "2005-2009",
    questions: [
      {
        id: "00s-1",
        prompt: "Which object is most associated with a 2000s school computer room?",
        options: ["A shared desktop with a login card", "A stone tablet", "A mechanical typewriter", "A cassette-only player"],
        correctIndex: 0,
        explanation:
          "Computer rooms often involved shared machines, login routines and carefully allocated time.",
      },
      {
        id: "00s-2",
        prompt: "What did a polyphonic ringtone add to a phone?",
        options: ["A melody made from multiple tones", "A touch keyboard", "A high-resolution camera", "A social-media feed"],
        correctIndex: 0,
        explanation:
          "Polyphonic ringtones were a distinctive early-2000s mobile-phone feature and a small form of self-expression.",
      },
      {
        id: "00s-3",
        prompt: "Which statement best captures 2000s play?",
        options: [
          "Online and handheld play grew while outdoor games continued",
          "Playgrounds disappeared everywhere",
          "All games became free",
          "No one played board games",
        ],
        correctIndex: 0,
        explanation:
          "New digital routines joined, rather than completely replaced, local outdoor and tabletop play.",
      },
      {
        id: "00s-4",
        prompt: "Which item would most likely appear in a 2000s pencil case?",
        options: ["A gel pen", "A fountain-pen cleaning kit only", "A floppy-disk label only", "A telegram form"],
        correctIndex: 0,
        explanation:
          "Gel pens, highlighters and pencil-case decoration were part of many 2000s school routines.",
      },
    ],
  },
  {
    slug: "rivers-and-village-knowledge",
    title: "Rivers, Ponds & Village Knowledge",
    description:
      "A gentle quiz about ecosystems, cultural memory and safe ways to think about water.",
    category: "River and village culture",
    featured: true,
    questions: [
      {
        id: "river-1",
        prompt: "Why should a childhood river story include historical context?",
        options: [
          "To show that conditions and safety knowledge can change",
          "To encourage readers to repeat every activity",
          "To provide a route to the exact location",
          "To turn the story into a competition",
        ],
        correctIndex: 0,
        explanation:
          "Context helps readers understand the memory without treating it as current advice.",
      },
      {
        id: "river-2",
        prompt: "Which is the safest role for the NostalgiaVerse river games?",
        options: [
          "Fictional exploration and puzzles",
          "Real-world jump challenges",
          "Unsupervised swimming instructions",
          "Precise location sharing",
        ],
        correctIndex: 0,
        explanation:
          "The games use fictional maps and calm puzzles, not real-world water instructions or challenges.",
      },
      {
        id: "river-3",
        prompt: "What does a healthy river ecosystem include?",
        options: [
          "Only fish",
          "Connected plants, animals, water, banks and surrounding habitats",
          "Only deep water",
          "No human history",
        ],
        correctIndex: 1,
        explanation:
          "Rivers are connected ecosystems with banks, floodplains, wetlands and many forms of life.",
      },
      {
        id: "river-4",
        prompt: "What should you do if a memory involves a dangerous activity?",
        options: [
          "Describe it as a personal memory without presenting it as a recommendation",
          "Add a step-by-step tutorial",
          "Ask readers to film themselves repeating it",
          "Offer points for copying it",
        ],
        correctIndex: 0,
        explanation:
          "Honest storytelling and encouragement to repeat an unsafe act are very different things.",
      },
      {
        id: "river-5",
        prompt: "Which detail should be removed from a public memory?",
        options: [
          "The decade",
          "The broad region",
          "A private home address",
          "The contributor’s chosen display name",
        ],
        correctIndex: 2,
        explanation:
          "Private addresses, phone numbers and precise locations must not be exposed. Broad regional context is enough.",
      },
    ],
  },
  {
    slug: "pen-fight-desk-trivia",
    title: "Pen Fight: Desk Legends Trivia",
    description:
      "Test your knowledge of school-desk culture and the safe virtual game design.",
    category: "Pen Fight trivia",
    questions: [
      {
        id: "pen-1",
        prompt: "What does a player use in NostalgiaVerse Pen Fight?",
        options: [
          "A fictional virtual pen token",
          "A sharpened real pen",
          "A real classroom desk",
          "A thrown pencil",
        ],
        correctIndex: 0,
        explanation:
          "The game uses fictional digital tokens on a virtual desk. It is not a guide to real pen fighting.",
      },
      {
        id: "pen-2",
        prompt: "What is the main skill the virtual game is designed around?",
        options: ["Angle, power and positioning", "Physical force", "Shouting", "Real-world throwing"],
        correctIndex: 0,
        explanation:
          "Desk Legends is a turn-based game of aim, controlled power and positional strategy.",
      },
      {
        id: "pen-3",
        prompt: "Which mode is planned for two people sharing one device?",
        options: ["Local two-player", "Anonymous global chat", "Location-based matchmaking", "Unmoderated public rooms"],
        correctIndex: 0,
        explanation:
          "Local multiplayer keeps the first release simple, private and free from open chat.",
      },
      {
        id: "pen-4",
        prompt: "How does the design treat classroom disruption?",
        options: [
          "It does not reward it",
          "It gives bonus points for it",
          "It includes real-world dares",
          "It asks players to leave class",
        ],
        correctIndex: 0,
        explanation:
          "The game is for home or approved break-time play and never rewards aggression or disruption.",
      },
    ],
  },
  {
    slug: "school-days-around-the-world",
    title: "School Days Around the World",
    description:
      "Lunchboxes, pencil cases, morning routines and the universal art of saving a seat.",
    category: "School memories",
    questions: [
      {
        id: "school-1",
        prompt: "What often made a school lunchbox emotionally significant?",
        options: [
          "It connected home, family and the social world of school",
          "It was always identical for every child",
          "It was only a container",
          "It was always bought at school",
        ],
        correctIndex: 0,
        explanation:
          "Lunchboxes carried food, family habits and opportunities for sharing, trading and friendship.",
      },
      {
        id: "school-2",
        prompt: "Which is an example of notebook material culture?",
        options: ["A decorated exercise-book cover", "A fishing boat", "A bus ticket only", "A television aerial"],
        correctIndex: 0,
        explanation:
          "Covers, stickers, margins and back pages turned notebooks into personal and social objects.",
      },
      {
        id: "school-3",
        prompt: "Why should school memories include a country and broad region?",
        options: [
          "To expose a school’s exact address",
          "To show how routines differ across places",
          "To rank schools",
          "To identify classmates",
        ],
        correctIndex: 1,
        explanation:
          "Broad context reveals diversity without exposing private information about schools or children.",
      },
      {
        id: "school-4",
        prompt: "What is the safest way to include another person in a childhood story?",
        options: [
          "Avoid identifying details unless you have appropriate permission",
          "Publish their full name and contact details",
          "Tag their precise location",
          "Share a private photograph without asking",
        ],
        correctIndex: 0,
        explanation:
          "Privacy and consent matter, especially when a story or photograph involves children.",
      },
    ],
  },
  {
    slug: "water-safety-quiz",
    title: "Water Safety: Think Before the Edge",
    description:
      "A prevention-focused quiz about recognising water hazards, respecting boundaries and understanding why memories are not instructions.",
    category: "River and village culture",
    featured: true,
    questions: [
      {
        id: "water-safety-1",
        prompt: "What is the safest response to an unfamiliar river or pond?",
        options: [
          "Enter slowly to test the depth",
          "Stay out and follow local safety guidance",
          "Jump from the highest nearby point",
          "Ask a friend to push you in",
        ],
        correctIndex: 1,
        explanation:
          "Unknown water can hide currents, depth changes, cold water and unstable banks. Do not enter it or encourage anyone else to do so.",
      },
      {
        id: "water-safety-2",
        prompt: "Why is a childhood memory not a safety guide?",
        options: [
          "Because conditions, knowledge and supervision may have changed",
          "Because all childhood memories are false",
          "Because only professional athletes can assess water",
          "Because rivers never change",
        ],
        correctIndex: 0,
        explanation:
          "A memory describes one person’s past. It does not establish that an activity was safe or that it is safe to repeat now.",
      },
      {
        id: "water-safety-3",
        prompt: "Which feature can make a riverbank hazardous?",
        options: [
          "A stable, designated viewing platform",
          "An unstable or slippery edge",
          "A clear safety sign",
          "A supervised public facility",
        ],
        correctIndex: 1,
        explanation:
          "Slippery, steep or unstable edges can collapse or cause a fall. Keep away from unsafe edges and follow local warnings.",
      },
      {
        id: "water-safety-4",
        prompt: "What should a NostalgiaVerse story avoid?",
        options: [
          "Broad regional context",
          "Historical and family detail",
          "Step-by-step instructions for a dangerous jump",
          "A note that conditions have changed",
        ],
        correctIndex: 2,
        explanation:
          "Dangerous experiences can be discussed as history, but operational instructions and dares are not acceptable.",
      },
      {
        id: "water-safety-5",
        prompt: "What is the purpose of the platform’s river games?",
        options: [
          "To train players for real river entry",
          "To offer fictional exploration and puzzles",
          "To rank risky real-world stunts",
          "To share precise swimming locations",
        ],
        correctIndex: 1,
        explanation:
          "The games are fictional, screen-based activities. They do not require or encourage real-world water entry.",
      },
    ],
  },

];

export function getQuiz(slug: string) {
  return quizzes.find((quiz) => quiz.slug === slug);
}