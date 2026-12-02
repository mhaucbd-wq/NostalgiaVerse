import type { GameDesign } from "./types";

export const games: GameDesign[] = [
  {
    slug: "snake",
    title: "Pixel Garden Snake",
    family: "arcade",
    summary:
      "Guide a friendly pixel snake through a walled garden, collect fruit and grow without crossing your own trail.",
    inspiration:
      "The timeless grid-and-growth arcade format, rebuilt with original code, a gentle garden palette and no borrowed assets.",
    objective:
      "Collect the requested fruit before the timer expires. Each fruit lengthens the snake and adds to your combo. The run ends if you hit a wall, an obstacle or yourself.",
    controls: {
      keyboard: "Arrow keys or WASD to steer; Space to pause; Enter to start or restart.",
      touch: "Swipe anywhere on the board or use the on-screen direction pad; tap Pause to stop.",
    },
    difficulty: [
      "Easy: slow tick, no obstacles, generous timer.",
      "Medium: faster growth, a few garden stones and a combo timer.",
      "Hard: faster tick, moving gates and shorter combo windows.",
    ],
    scoring:
      "Fruit values, remaining-time bonus and a multiplier for consecutive fruit collected before the combo ring empties. Scores are saved locally in Phase 2.",
    accessibility:
      "High-contrast fruit silhouettes, optional reduced motion, scalable board, no colour-only cues and full keyboard support.",
    safety:
      "No in-game purchases, chat, ads or external links during play. The game pauses when the tab loses focus.",
    modes: ["Single player", "Daily seeded garden (planned)"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "green",
    featured: true,
  },
  {
    slug: "memory-match",
    title: "Memory Tin",
    family: "arcade",
    summary:
      "Open a virtual biscuit tin of childhood treasures and match pairs using observation and recall.",
    inspiration:
      "The classic concentration card format with an original set of nostalgic objects and culturally rotating collections.",
    objective:
      "Reveal two tiles at a time and match every pair in as few turns as possible. A matched pair stays open and reveals a tiny fact.",
    controls: {
      keyboard: "Arrow keys move focus; Enter or Space flips a tile; Escape pauses.",
      touch: "Tap a tile to reveal it; use the large Pause and Restart buttons.",
    },
    difficulty: [
      "Easy: 4 × 3 board with generous preview.",
      "Medium: 4 × 4 board with no preview.",
      "Hard: 6 × 4 board with a gentle move limit.",
    ],
    scoring:
      "Base pair points, efficiency bonus and optional time bonus. No streak pressure and no penalty for taking a break.",
    accessibility:
      "Distinct object shapes as well as colours, screen-reader labels, focus indicators, reduced-motion flips and no timer requirement.",
    safety:
      "All object art is original or licensed. Facts are reviewed for cultural accuracy and contain no branded characters.",
    modes: ["Single player", "Local two-player turns"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "orange",
    featured: true,
  },
  {
    slug: "brick-breaker",
    title: "Starlight Brick Breaker",
    family: "arcade",
    summary:
      "Bounce a comet of light across a tiny retro skyline and clear patterned bricks with a paddle-powered night train.",
    inspiration:
      "The paddle-and-ball block-clearing genre, with original level art, physics tuning and a warm midnight visual identity.",
    objective:
      "Keep the light-ball in play, clear every breakable brick and catch occasional power-ups. Clear the final pattern to complete the level.",
    controls: {
      keyboard: "Left and Right arrows or A/D move the paddle; Space launches and pauses; R restarts.",
      touch: "Drag the paddle along the bottom rail; tap to launch; use the visible pause button.",
    },
    difficulty: [
      "Easy: wide paddle, slower ball and three lives.",
      "Medium: standard paddle and progressive ball speed.",
      "Hard: narrow paddle, faster ball and angled brick layouts.",
    ],
    scoring:
      "Brick values, level-clear bonus, remaining-life bonus and a multiplier for clearing several bricks without touching the paddle.",
    accessibility:
      "Ball trail, high-contrast mode, reduced screen shake, keyboard-only play and independent sound controls.",
    safety:
      "No flashing effects above accessibility thresholds and no competitive public leaderboard requirement for children.",
    modes: ["Single player", "Relaxed endless mode (planned)"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
    status: "design-ready",
    phase: 2,
    accent: "lavender",
    featured: true,
  },
  {
    slug: "tic-tac-toe",
    title: "Notebook Noughts & Crosses",
    family: "board",
    summary:
      "A hand-drawn notebook duel of noughts and crosses with a thoughtful computer opponent and local two-player mode.",
    inspiration:
      "The enduring paper-and-pencil game, presented as an original interactive notebook with no external assets.",
    objective:
      "Place three matching marks in a horizontal, vertical or diagonal line before your opponent. Fill the board without a line to draw.",
    controls: {
      keyboard: "Arrow keys choose a square; Enter places a mark; R restarts; Escape returns to the menu.",
      touch: "Tap an empty square and confirm with the large Place button if motor-accessibility mode is enabled.",
    },
    difficulty: [
      "Easy: the computer chooses randomly but blocks immediate wins.",
      "Medium: the computer uses a shallow strategy with occasional variety.",
      "Hard: the computer uses an optimal minimax strategy and never loses.",
    ],
    scoring:
      "Wins, draws and rematches are tracked for the current session. First to three round wins takes the notebook crown.",
    accessibility:
      "Marks differ by shape, every square has a coordinate label and the complete game is playable without a pointer.",
    safety:
      "Local multiplayer only: no open chat, usernames are optional and no personal information is requested.",
    modes: ["Single player versus computer", "Two players on one device"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "blue",
    featured: true,
  },
  {
    slug: "pen-fight",
    title: "Pen Fight: Desk Legends",
    family: "school-desk",
    summary:
      "An original turn-based desk-top strategy game with fictional pen tokens, notebook goals and a beautifully cluttered school desk.",
    inspiration:
      "The memory of school-desk pen games, translated into a safe digital sport about angles, positioning and friendly rematches.",
    objective:
      "Take turns flicking a fictional pen token across a wooden desk. Land inside the notebook scoring zone or closest to the target star. First to seven points wins the match.",
    controls: {
      keyboard: "Left/Right set the angle; hold and release Space to set power; Tab switches token; Enter confirms.",
      touch: "Drag back from your token to aim, adjust with the angle slider and release to flick. A separate power control supports switch access.",
    },
    difficulty: [
      "Easy: the computer favours simple shots and leaves generous openings.",
      "Medium: the computer aims for scoring zones and blocks central routes.",
      "Hard: the computer plans bank shots and uses power with high precision.",
    ],
    scoring:
      "Three points for the centre star, two for the notebook zone and one for the closest token when no zone is hit. Fouls cost one point; scores never drop below zero.",
    accessibility:
      "Trajectory preview, reduced motion, haptic-free play, high-contrast desk markings, keyboard alternatives to gestures and a colour-independent token selector.",
    safety:
      "This is a fictional digital token game only. It contains no instructions for real pen fighting, no sharp objects and no rewards for physical aggression or classroom disruption.",
    modes: [
      "Single player versus computer",
      "Two players sharing one device",
      "Practice with trajectory preview",
    ],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1995-1999", "2000-2004", "2005-2009", "2010-2014"],
    status: "design-ready",
    phase: 2,
    accent: "orange",
    featured: true,
  },
  {
    slug: "marbles-garden",
    title: "Marbles: Circle of Seasons",
    family: "traditional",
    summary:
      "Aim, roll and curve a glass marble around a softly illustrated courtyard to collect seasonal markers.",
    inspiration:
      "Marble games remembered across South Asia and beyond. The digital rules are original and the game celebrates skill rather than wagering treasured objects.",
    objective:
      "Roll your marble into the circle and tap the target marbles before your turns run out. Keep your shooter inside the ring to earn a bonus shot.",
    controls: {
      keyboard: "Arrow keys aim; hold Space to charge and release to roll; Q/E applies curve; P pauses.",
      touch: "Drag from the marble to set direction and power; use the curve slider and release to roll.",
    },
    difficulty: [
      "Easy: straight aim guide, slow surface and close targets.",
      "Medium: sand patches and bank shots with a shorter guide.",
      "Hard: mixed surfaces, moving leaves and precision scoring.",
    ],
    scoring:
      "Target values, consecutive hits and a season-set bonus. No marbles are ever lost or wagered; every run uses virtual tokens.",
    accessibility:
      "Adjustable aim guide, high-contrast rings, optional trajectory dots, reduced motion and a non-timed mode.",
    safety:
      "A purely virtual game. It does not ask children to collect, wager or throw real objects and contains no public chat.",
    modes: ["Single player", "Local alternating turns"],
    countryCodes: ["BD", "IN", "PK", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
    status: "design-ready",
    phase: 2,
    accent: "green",
  },
  {
    slug: "lattu-spin",
    title: "Lattu: Spin & Balance",
    family: "traditional",
    summary:
      "Wind a virtual spinning top, find the right release rhythm and keep it dancing across a sequence of patterns.",
    inspiration:
      "Lattu and spinning-top traditions from Bangladesh, India, Pakistan and other regions, rebuilt as a timing-and-balance arcade game.",
    objective:
      "Wind, release and nudge a virtual top to collect stars while its spin meter remains above zero. Complete the pattern before the final bell.",
    controls: {
      keyboard: "Alternate Left/Right to wind; Space releases; arrows nudge while spinning; P pauses.",
      touch: "Swipe around the top to wind; tap Release; drag gently to guide the top.",
    },
    difficulty: [
      "Easy: slow spin loss and wide star positions.",
      "Medium: moving patterns and bumpers.",
      "Hard: faster spin loss and precision balance zones.",
    ],
    scoring:
      "Stars, remaining spin and a smooth-release bonus. The top is always virtual and there is no physical throwing instruction.",
    accessibility:
      "Visual spin meter, optional audio pulse, reduced camera sway, one-switch timing mode and adjustable game speed.",
    safety:
      "The game uses a digital top only and never asks players to spin or throw real objects near people.",
    modes: ["Single player", "Daily pattern (planned)"],
    countryCodes: ["BD", "IN", "PK", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
    status: "design-ready",
    phase: 2,
    accent: "lavender",
  },
  {
    slug: "hopscotch-trail",
    title: "Hopscotch: Chalk Trail",
    family: "traditional",
    summary:
      "A rhythm-and-memory journey across chalk-drawn courtyards, from Dhaka to London and beyond.",
    inspiration:
      "Hopscotch, peever, stapu and regional chalk-grid games, presented as a respectful digital celebration with multiple layouts.",
    objective:
      "Toss a virtual marker onto the next number, then follow the hopping and landing pattern without stepping on a line.",
    controls: {
      keyboard: "Arrow keys select a lane; Space starts a timed hop; Enter confirms the marker target.",
      touch: "Tap the target square and swipe up to hop; follow the highlighted landing sequence.",
    },
    difficulty: [
      "Easy: no timer and a full landing guide.",
      "Medium: alternating hops and a gentle rhythm meter.",
      "Hard: complex regional layouts and faster sequences.",
    ],
    scoring:
      "Clean landings, sequence accuracy and layout completion. Players can practise freely without losing a turn.",
    accessibility:
      "Numbered and shaped squares, no reliance on colour, screen-reader pattern descriptions and a no-timing option.",
    safety:
      "No real-world jumping challenge is required. The activity is a screen-based pattern game, not an instruction to jump in unsafe places.",
    modes: ["Single player", "Local turn-based challenge"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "blue",
  },
  {
    slug: "carrom-courtyard",
    title: "Carrom: Courtyard Cup",
    family: "traditional",
    summary:
      "A polished, turn-based carrom-inspired striker game with readable physics and relaxed local multiplayer.",
    inspiration:
      "Carrom and related tabletop flick games, with an original board presentation and no simulation of gambling or wagering.",
    objective:
      "Pocket your assigned discs and finish with the star disc. Use bank shots and gentle positional play to outscore the other side.",
    controls: {
      keyboard: "Left/Right position the striker; A/D set angle; hold Space for power and release to strike; P pauses.",
      touch: "Drag the striker along the baseline, pull back to aim and set power, then release.",
    },
    difficulty: [
      "Easy: aim guide, slower discs and forgiving pockets.",
      "Medium: shorter guide and standard table response.",
      "Hard: precise physics, no guide and stronger computer planning.",
    ],
    scoring:
      "Disc values, pocketed-star bonus and a clean-clearance bonus. Matches are short and can be paused at any turn.",
    accessibility:
      "Shape-coded discs, high-contrast pockets, adjustable animation speed and keyboard-only aiming.",
    safety:
      "No betting, currency, public matchmaking or open chat. Local and computer play only in Phase 2.",
    modes: ["Single player versus computer", "Two players on one device"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "orange",
  },
  {
    slug: "lagori-tower",
    title: "Lagori: Seven Stones",
    family: "traditional",
    summary:
      "Build the stone tower, aim a soft ball and plan the rebuild in this original, fast-turn strategy game.",
    inspiration:
      "Lagori, pithu and related seven-stones games from South Asia, redesigned as a safe digital sport with soft virtual equipment.",
    objective:
      "Knock down the tower, then tag highlighted rebuild points before the fielding side clears the ball. Alternate roles each round.",
    controls: {
      keyboard: "Arrow keys aim; Space throws; number keys choose a rebuild route; P pauses.",
      touch: "Drag to aim and release to throw; tap the glowing rebuild route before the timer expires.",
    },
    difficulty: [
      "Easy: wide target and slow fielding timer.",
      "Medium: moving target and route choices.",
      "Hard: precision aim and faster tactical fielding.",
    ],
    scoring:
      "Tower hits, successful rebuild points and teamwork bonuses. No virtual player is ever hit by the ball.",
    safety:
      "The ball is soft and fictional, no player is targeted, and the game never asks users to throw real objects at people or structures.",
    accessibility:
      "Large targets, route previews, reduced motion and a turn-based mode that removes all time pressure.",
    modes: ["Single player versus computer", "Local two-player turns"],
    countryCodes: ["BD", "IN", "PK"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
    status: "design-ready",
    phase: 2,
    accent: "green",
  },
  {
    slug: "gilli-danda-dash",
    title: "Gilli Danda: Monsoon Dash",
    family: "traditional",
    summary:
      "A timing-and-angle game inspired by gilli danda, set on a bright fictional village field after the rain.",
    inspiration:
      "Gilli danda and related stick-and-peg games remembered across South Asia, translated into a non-contact digital timing sport.",
    objective:
      "Time the strike to lift the gilli, then choose a safe landing lane to score distance points and collect field markers.",
    controls: {
      keyboard: "Space starts and stops the timing meter; Left/Right choose a lane; Enter confirms the strike.",
      touch: "Tap Strike in the highlighted timing zone, then tap one of three landing lanes.",
    },
    difficulty: [
      "Easy: broad timing zone and short field.",
      "Medium: narrower timing and a crosswind meter.",
      "Hard: precision timing and changing field targets.",
    ],
    scoring:
      "Distance bands, accuracy stars and a three-round match total. The gilli always lands in a marked virtual field.",
    safety:
      "The game uses fictional tokens and contains no instructions for striking real sticks or aiming objects at people.",
    accessibility:
      "Large timing cues, optional sound off, high-contrast meters and an untimed practice mode.",
    modes: ["Single player", "Local alternating innings"],
    countryCodes: ["BD", "IN", "PK"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
    status: "design-ready",
    phase: 2,
    accent: "lavender",
  },
  {
    slug: "river-explorer",
    title: "River Explorer",
    family: "river-village",
    summary:
      "Sail a little paper boat through a fictional river atlas, discovering landscapes, wildlife and water-safety facts.",
    inspiration:
      "River and delta childhoods, with an original fictional map that does not encourage travel to real locations or entry into water.",
    objective:
      "Guide the boat between illustrated river stations, collect nature notes and answer a short question at each stop.",
    controls: {
      keyboard: "Arrow keys steer; Space interacts with a station; M opens the map; P pauses.",
      touch: "Use the left/right steering buttons or tilt-free drag; tap a glowing station to learn more.",
    },
    difficulty: [
      "Relaxed: no timer, wide channel and unlimited hints.",
      "Explorer: currents and a field-note checklist.",
      "Naturalist: more stations and richer ecosystem questions.",
    ],
    scoring:
      "Field notes, ecosystem matches and completion badges. There are no speed records and no risky manoeuvres.",
    accessibility:
      "Calm palette, reduced motion, narrated-text alternatives, high-contrast banks and a screen-reader station list.",
    safety:
      "A fictional on-screen journey only. It never instructs players to enter water, jump from heights or visit an unsupervised real location.",
    modes: ["Single player", "Relaxed exploration"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "blue",
    featured: true,
  },
  {
    slug: "boat-journey-puzzle",
    title: "Boat Journey Puzzle",
    family: "river-village",
    summary:
      "Slide river tiles to make a safe route for a little ferry carrying market baskets between fictional islands.",
    inspiration:
      "Traditional river transport and market journeys, reimagined as a calm route-building puzzle rather than a navigation tutorial.",
    objective:
      "Rotate and place river tiles so the ferry can reach the market before the picnic basket empties. Avoid whirlpools and sandbars.",
    controls: {
      keyboard: "Arrow keys select a tile; R rotates; Enter places; H shows a hint; P pauses.",
      touch: "Tap a tile to rotate; drag it into the highlighted river slot; tap Hint when needed.",
    },
    difficulty: [
      "Easy: small grid and no turn limit.",
      "Medium: larger grid and limited special tiles.",
      "Hard: branching routes and optional move targets.",
    ],
    scoring:
      "Route completion, baskets delivered and optional move efficiency. Hints never reduce the completion reward.",
    accessibility:
      "Shape-coded river edges, no timer requirement, zoomable board, reduced motion and full keyboard play.",
    safety:
      "The ferry route is fictional. The game provides no real boating, swimming or water-entry guidance and includes simple safety facts at the dock.",
    modes: ["Single player", "Daily puzzle (planned)"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
    status: "design-ready",
    phase: 2,
    accent: "green",
  },
  {
    slug: "village-life",
    title: "Village Life: Little Seasons",
    family: "simulation",
    summary:
      "Tend a fictional village homestead through planting, market days, festivals and monsoon evenings.",
    inspiration:
      "South Asian village routines and seasonal landscapes, designed as a gentle fictional simulation with no real-world location data.",
    objective:
      "Complete small daily activities, care for a garden, prepare for market and collect stories from fictional neighbours.",
    controls: {
      keyboard: "WASD or arrows move; E interacts; I opens inventory; M opens the map; Escape pauses.",
      touch: "Tap a destination to walk; tap characters and objects to interact; use the large activity buttons.",
    },
    difficulty: [
      "Story: no resource pressure and guided activities.",
      "Seasons: balanced tasks and changing weather.",
      "Homestead: deeper planning and collection goals.",
    ],
    scoring:
      "Story badges, garden harvests and festival preparations. There is no fail state for taking a break.",
    accessibility:
      "No reflex requirement, scalable text, reduced motion, clear interaction icons and a screen-reader activity journal.",
    safety:
      "A fictional village with no precise geolocation, strangers, chat or real-world errands. Water bodies are scenery and cannot be entered.",
    modes: ["Single player", "Local co-op planning (planned)"],
    countryCodes: ["BD", "IN", "PK", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
    status: "design-ready",
    phase: 2,
    accent: "orange",
  },
  {
    slug: "fishing-puzzle",
    title: "Traditional Fishing Puzzle",
    family: "river-village",
    summary: "A quiet pattern puzzle about sorting a fictional catch by shape, size and season.",
    inspiration:
      "The visual memory of traditional fishing baskets and river markets, with no instruction for real fishing or handling animals.",
    objective:
      "Match illustrated fish tiles to the right basket patterns before the boat reaches the fictional market dock.",
    controls: {
      keyboard: "Arrow keys select a tile; Enter picks and places; H requests a hint; P pauses.",
      touch: "Drag a tile to the matching basket; tap Hint for a pattern clue.",
    },
    difficulty: [
      "Easy: three shapes and no timer.",
      "Medium: five shapes and a short route.",
      "Hard: layered patterns and optional move targets.",
    ],
    scoring:
      "Correct patterns, completed baskets and a relaxed-mode completion badge. Fish are never harmed in the animation.",
    accessibility:
      "Shape and pattern labels, colour-independent matching, zoom, reduced motion and no time pressure in relaxed mode.",
    safety:
      "An abstract tile puzzle only. It gives no fishing, boating, swimming or water-entry instructions and uses a fictional species set.",
    modes: ["Single player", "Relaxed endless sorting"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
    status: "design-ready",
    phase: 2,
    accent: "lavender",
  },
  {
    slug: "starlight-squadron",
    title: "Starlight Squadron",
    family: "arcade",
    summary:
      "Pilot a tiny original star skiff through a neon asteroid garden, rescuing lost satellites and outmanoeuvring geometric drones.",
    inspiration:
      "The fixed-screen and scrolling space-shooter traditions of the arcade era, rebuilt with original ships, patterns, code and sound design.",
    objective:
      "Clear each wave, collect rescued satellite cores and defeat the pattern-based guardian at the end of the sector. Avoid collisions and incoming shots.",
    controls: {
      keyboard: "Arrow keys or WASD move; Space fires; X uses a collected pulse; P pauses; Enter starts or restarts.",
      touch: "Drag to move with relative touch; hold the Fire button to shoot and tap Pulse to clear nearby projectiles.",
    },
    difficulty: [
      "Easy: slow formations, generous shields and no scrolling hazards.",
      "Medium: mixed formations, asteroid drift and standard boss patterns.",
      "Hard: faster patterns, tighter routes and an extra guardian phase.",
    ],
    scoring:
      "Wave clears, rescued cores, accuracy bonus and a no-hit sector multiplier. Local high scores are separated by difficulty.",
    accessibility:
      "Projectile outlines, reduced flash, independent screen-shake control, scalable HUD, full keyboard play and a hold-to-fire option.",
    safety:
      "Fictional, non-graphic space action with no gore, gambling, chat or in-game purchases. The game pauses on focus loss.",
    modes: ["Single player", "Score attack", "Relaxed practice (planned)"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "lavender",
  },
  {
    slug: "retro-racer",
    title: "Retro Racer: Sunset Circuit",
    family: "arcade",
    summary:
      "Race a tiny original roadster through pixel-lined coastal roads, mountain passes and neon city evenings.",
    inspiration:
      "The accessible checkpoint racers of the 1990s and 2000s, with original tracks, vehicles, handling and a warm retro-futurist art direction.",
    objective:
      "Pass each checkpoint before time expires, collect repair stars and finish the circuit ahead of three computer rivals.",
    controls: {
      keyboard: "Arrow keys steer, accelerate and brake; Space uses a collected boost; P pauses; R restarts the race.",
      touch: "Use left/right steering buttons, an accelerator pedal and a large brake button; optional tilt is never required.",
    },
    difficulty: [
      "Easy: gentle steering assist, extra checkpoint time and slower rivals.",
      "Medium: standard handling, balanced rivals and three-lap circuits.",
      "Hard: manual steering, faster rivals and tighter checkpoint targets.",
    ],
    scoring:
      "Position points, checkpoint time bonuses, clean-racing stars and a circuit completion reward. No fuel or paid repair mechanics.",
    accessibility:
      "Steering assist, high-contrast road edges, reduced speed lines, scalable controls, colour-independent rival markers and full keyboard support.",
    safety:
      "A fictional arcade racer with no real-world driving instruction, no licensed brands and no reward for dangerous real-life driving.",
    modes: ["Single player versus computer", "Time trial", "Local split-screen (planned)"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
    status: "design-ready",
    phase: 2,
    accent: "orange",
  },
  {
    slug: "nine-courtyards",
    title: "Nine Courtyards",
    family: "board",
    summary:
      "An original alignment-and-capture board game played across nine illustrated courtyard gardens.",
    inspiration:
      "Traditional alignment, blocking and capture games from several cultures, combined into a new original ruleset with no claim to one authentic origin.",
    objective:
      "Place your tokens, complete lines of three and use a completed line to remove an opposing marker. Reduce the other side to two tokens or block every move to win.",
    controls: {
      keyboard: "Arrow keys move the board cursor; Enter places or selects a token; U undoes in practice; P pauses.",
      touch: "Tap a highlighted intersection; confirm moves with the large Place button when motor-accessibility mode is on.",
    },
    difficulty: [
      "Easy: a friendly computer that explains immediate threats.",
      "Medium: a tactical computer with opening variety.",
      "Hard: deeper search and optional no-undo matches.",
    ],
    scoring:
      "Round wins, remaining tokens and an optional efficiency bonus. Practice mode is unranked and supports undo.",
    accessibility:
      "Shape-coded tokens, coordinate labels, high-contrast intersections, no timer requirement and a complete screen-reader move history.",
    safety:
      "A peaceful fictional board game with no wagering, public chat, cultural stereotypes or real-world competitive pressure.",
    modes: ["Single player versus computer", "Two players on one device", "Practice with undo"],
    countryCodes: ["BD", "IN", "PK", "US", "GB", "CN"],
    decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
    status: "design-ready",
    phase: 2,
    accent: "green",
  },

];

export const gameFamilies = [
  { slug: "arcade", title: "Classic arcade", description: "Fast, friendly originals with a retro heartbeat." },
  { slug: "traditional", title: "Traditional games", description: "Courtyard and playground skills, thoughtfully digitised." },
  { slug: "school-desk", title: "School desk", description: "Notebook-and-token games with local multiplayer." },
  { slug: "river-village", title: "River & village", description: "Calm exploration, puzzles and cultural discovery." },
  { slug: "board", title: "Board & paper", description: "Timeless turn-based games with original presentation." },
  { slug: "simulation", title: "Gentle simulation", description: "Fictional places, seasons and everyday stories." },
] as const;

export function getGame(slug: string) {
  return games.find((game) => game.slug === slug);
}

export function getGamesByFamily(family: string) {
  return games.filter((game) => game.family === family);
}

export function getGamesByCountry(countryCode: string) {
  return games.filter((game) =>
    game.countryCodes.includes(countryCode as GameDesign["countryCodes"][number]),
  );
}

export function getGamesByDecade(decadeSlug: string) {
  return games.filter((game) => game.decadeSlugs.includes(decadeSlug));
}