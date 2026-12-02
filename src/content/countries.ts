import type { Country } from "./types";

export const countries: Country[] = [
  {
    code: "BD",
    slug: "bangladesh",
    name: "Bangladesh",
    nativeName: "বাংলাদেশ",
    flag: "🇧🇩",
    tagline: "Courtyard games, river paths and monsoon afternoons.",
    summary:
      "From kanamachi and dariabandha to pencil-box collections, iftar tables and boats on wide rivers, Bangladeshi childhoods are richly local and wonderfully varied.",
    culturalNote:
      "Bangladesh is not one single childhood. A river-island upbringing, a Dhaka apartment, a Sylheti tea-garden town and a coastal village can hold very different games, foods and languages. These entries are starting points for regionally reviewed contributions.",
    accent: "green",
    contentStatus: "published",
    regions: [
      { slug: "dhaka", name: "Dhaka", note: "Dense neighbourhoods, school rooftops and old stationery shops." },
      { slug: "sylhet", name: "Sylhet", note: "Tea gardens, hills, haor wetlands and distinctive local traditions." },
      { slug: "khulna", name: "Khulna", note: "Rivers, Sundarbans-edge communities and southern food memories." },
      { slug: "chattogram", name: "Chattogram", note: "Hills, coast, port-city streets and diverse hill and coastal cultures." },
      { slug: "rajshahi", name: "Rajshahi", note: "Mango seasons, Barind landscapes and northern playground games." },
    ],
    highlights: [
      {
        title: "Kanamachi",
        description:
          "A blindfold catching game remembered in many Bangladeshi courtyards. Players agree boundaries and use calls and responses to guide the catcher.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
        category: "Playground games",
      },
      {
        title: "Dariabandha",
        description:
          "A team pursuit game played across marked lines or zones, with rules that vary between neighbourhoods and school fields.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
        category: "Playground games",
      },
      {
        title: "Gollachhut and marbles",
        description:
          "Gollachhut, gollilaoch and marble games turned a small patch of earth into a season-long championship with negotiated rules.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004"],
        category: "Traditional games",
      },
      {
        title: "Lattu, kites and pitha seasons",
        description:
          "Spinning tops, rooftop kite contests and winter pitha are remembered alongside the social rituals that surrounded them.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Toys and food",
      },
      {
        title: "School desks and stationery",
        description:
          "Geometry boxes, ink pens, exercise-book covers, pencil fights and carefully traded stickers formed a desk-side world of their own.",
        decadeSlugs: ["1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "School life",
      },
      {
        title: "Eid and festival visits",
        description:
          "New clothes, family visits, special food and neighbourhood gatherings are remembered with attention to Muslim, Hindu, Buddhist, Christian and indigenous family traditions.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Festivals",
      },
    ],
  },
  {
    code: "IN",
    slug: "india",
    name: "India",
    nativeName: "भारत",
    flag: "🇮🇳",
    tagline: "Gully cricket, carrom boards and a hundred local rulebooks.",
    summary:
      "A multilingual archive of gully cricket, lagori, carrom, marbles, regional playground games, school rituals, toys and festival memories.",
    culturalNote:
      "India’s childhood cultures differ by language, region, religion, class, landscape and generation. The same game may have several names and rule sets; contributors should identify where and when they played rather than presenting one version as universal.",
    accent: "orange",
    contentStatus: "published",
    regions: [
      { slug: "west-bengal", name: "West Bengal", note: "Para games, monsoon streets, football and literary childhoods." },
      { slug: "maharashtra", name: "Maharashtra", note: "Lagori, viti-dandu, chowk games and Mumbai gully cricket." },
      { slug: "punjab", name: "Punjab", note: "Pitto, gilli-danda, kite seasons and neighbourhood sport." },
      { slug: "tamil-nadu", name: "Tamil Nadu", note: "Pallanguzhi, hopscotch variants, carrom and beach play." },
      { slug: "kerala", name: "Kerala", note: "Kalikoodu, river and backwater memories and monsoon games." },
      { slug: "rajasthan", name: "Rajasthan", note: "Gilli-danda, marbles, courtyard games and desert-town evenings." },
    ],
    highlights: [
      {
        title: "Gully cricket",
        description:
          "A wall became a wicket, a chalk mark became a boundary and house rules settled everything from one-tip-one-hand to last-ball rematches.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Street sport",
      },
      {
        title: "Lagori / pitto",
        description:
          "A stacked set of flat stones, a soft ball and two teams create a fast game of aiming, rebuilding and chasing.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Traditional games",
      },
      {
        title: "Carrom and board games",
        description:
          "Carrom, ludo, snakes and ladders and chess-like regional boards brought generations around the same table.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Indoor games",
      },
      {
        title: "Marbles and spinning tops",
        description:
          "Kanche, gilli, lattoo and their many regional relatives turned small objects into treasured collections and skilled play.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
        category: "Traditional games",
      },
      {
        title: "School bags and lunch breaks",
        description:
          "Steel lunchboxes, shared snacks, notebook games, exam rituals and the walk home are documented by region and language.",
        decadeSlugs: ["1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "School life",
      },
      {
        title: "Kite seasons",
        description:
          "Makar Sankranti, Uttarayan, Basant and other local kite traditions are presented with their distinct calendars and cultural contexts.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Festivals",
      },
    ],
  },
  {
    code: "PK",
    slug: "pakistan",
    name: "Pakistan",
    nativeName: "پاکستان",
    flag: "🇵🇰",
    tagline: "Street cricket, gilli danda and games after the last bell.",
    summary:
      "An archive of street cricket, gilli danda, pithu, kanche, kite seasons, school life and childhoods across Pakistan’s provinces and languages.",
    culturalNote:
      "Pakistani childhoods span Punjabi, Sindhi, Pashto, Balochi, Urdu-speaking, Kashmiri and many other communities, as well as urban and rural settings. Regional names and rules are recorded rather than flattened into one national version.",
    accent: "lavender",
    contentStatus: "published",
    regions: [
      { slug: "punjab", name: "Punjab", note: "Gilli-danda, pithu, kite festivals and neighbourhood cricket." },
      { slug: "sindh", name: "Sindh", note: "Wanjh watti, regional games, river memories and Karachi street play." },
      { slug: "khyber-pakhtunkhwa", name: "Khyber Pakhtunkhwa", note: "Local outdoor games, mountain-town childhoods and seasonal play." },
      { slug: "balochistan", name: "Balochistan", note: "Regional games, desert landscapes and close-knit neighbourhood memories." },
      { slug: "gilgit-baltistan", name: "Gilgit-Baltistan", note: "Mountain seasons, local languages and cold-weather play." },
    ],
    highlights: [
      {
        title: "Street cricket",
        description:
          "Tennis-ball cricket adapted to lanes, courtyards and school grounds, with local rules for boundaries, lost balls and one-hand catches.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Street sport",
      },
      {
        title: "Gilli danda",
        description:
          "A small gilli and longer danda create a game of timing, distance and friendly dispute over the rules.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
        category: "Traditional games",
      },
      {
        title: "Pithu and kanche",
        description:
          "Stacked stones, a thrown ball and carefully aimed marbles made neighbourhood play social, skilful and endlessly replayable.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Traditional games",
      },
      {
        title: "Basant and kite memories",
        description:
          "Kite-making, rooftop gatherings and seasonal foods are documented alongside contemporary safety guidance and local rules.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Festivals",
      },
      {
        title: "School life and stationery",
        description:
          "School bags, geometry boxes, ink pens, lunch breaks, morning assemblies and friendships across language backgrounds.",
        decadeSlugs: ["1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "School life",
      },
      {
        title: "Ludo, carrom and indoor evenings",
        description:
          "Board games, cards used for harmless family play, radio and early television memories fill monsoon and winter evenings.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Indoor games",
      },
    ],
  },
  {
    code: "US",
    slug: "united-states",
    name: "United States",
    nativeName: "United States",
    flag: "🇺🇸",
    tagline: "Arcades, playground rituals and the golden age of the cartridge.",
    summary:
      "From neighbourhood arcades and mall toy stores to four-square, recess clubs and family game nights, a diverse archive of American childhoods.",
    culturalNote:
      "American childhood varies by region, community, income, migration history and access to technology. The archive includes urban, suburban and rural experiences and avoids treating any one brand or neighbourhood as universal.",
    accent: "blue",
    contentStatus: "published",
    regions: [
      { slug: "northeast", name: "Northeast", note: "City stoops, snowy recesses, boardwalks and suburban arcades." },
      { slug: "midwest", name: "Midwest", note: "Basement game nights, county fairs and school playground games." },
      { slug: "south", name: "South", note: "Porch evenings, outdoor play, regional food and school traditions." },
      { slug: "west", name: "West", note: "Arcades, skate culture, desert and mountain childhoods." },
      { slug: "pacific", name: "Pacific", note: "Island, coastal and Pacific childhood cultures and outdoor play." },
    ],
    highlights: [
      {
        title: "Neighbourhood arcades",
        description:
          "The glow of cabinets, a pocket of tokens and the crowd around a high-score screen created a social ritual beyond the games themselves.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
        category: "Arcades",
      },
      {
        title: "Four-square and playground games",
        description:
          "Four-square, hopscotch, tetherball, jump rope and hand-clapping games made recess a changing world of local rules.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Playground games",
      },
      {
        title: "Cartridge and disc collections",
        description:
          "Original game hardware, memory cards, instruction booklets and rental-store Fridays are remembered without redistributing commercial games.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Old technology",
      },
      {
        title: "School lunch and recess",
        description:
          "Lunch trays, packed-lunch trades, milk cartons, recess equipment and the social geography of the cafeteria.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "School life",
      },
      {
        title: "Toy-box treasures",
        description:
          "Building bricks, handheld electronic pets, trading cards, action figures and the handmade worlds children built around them.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Toys",
      },
      {
        title: "Saturday-morning rituals",
        description:
          "Television schedules, cereal bowls, comic books and video-store trips are explored as cultural history rather than reproduced media.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009"],
        category: "Entertainment",
      },
    ],
  },
  {
    code: "GB",
    slug: "united-kingdom",
    name: "United Kingdom",
    nativeName: "United Kingdom",
    flag: "🇬🇧",
    tagline: "Conkers, hopscotch and the sound of the school bell.",
    summary:
      "An archive of playground games, school traditions, seaside days, toy-box favourites and family entertainment across England, Scotland, Wales and Northern Ireland.",
    culturalNote:
      "The UK holds distinct national, regional and migrant childhood traditions. A Scottish scheme, a Welsh valley school, a London estate and a Northern Irish village can have different games, phrases and seasonal rituals.",
    accent: "orange",
    contentStatus: "published",
    regions: [
      { slug: "england", name: "England", note: "Regional playground lore, school traditions and city or village play." },
      { slug: "scotland", name: "Scotland", note: "Peever, street games, school rituals and island or Highland childhoods." },
      { slug: "wales", name: "Wales", note: "Bilingual school memories, valley streets and playground traditions." },
      { slug: "northern-ireland", name: "Northern Ireland", note: "Street games, school life and cross-community childhood memories." },
      { slug: "london", name: "London", note: "Estate play, park games and richly multilingual school communities." },
    ],
    highlights: [
      {
        title: "Conkers",
        description:
          "Horse-chestnut seeds, careful preparation and playground contests are remembered as folklore and seasonal craft, not as a safety recommendation.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Playground games",
      },
      {
        title: "Hopscotch and peever",
        description:
          "Chalk grids, a favourite marker and regional names such as peever turned pavements into precise little sporting worlds.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Playground games",
      },
      {
        title: "Playground clapping and skipping",
        description:
          "Clapping patterns, skipping rhymes and elastic-band games carried local versions, borrowed words and inventive new rules.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Playground games",
      },
      {
        title: "School dinners and tuck shops",
        description:
          "Dinner halls, packed lunches, tuck-shop queues, milk monitors and the politics of saving a seat for a friend.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "School life",
      },
      {
        title: "Toy-box and pocket-money favourites",
        description:
          "Trading cards, miniature figures, handheld games, annuals and the long deliberation at the corner-shop counter.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Toys",
      },
      {
        title: "Seaside and family entertainment",
        description:
          "Arcades, piers, caravan holidays, rainy-day board games and the journey home with sandy shoes.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Family traditions",
      },
    ],
  },
  {
    code: "CN",
    slug: "china",
    name: "China",
    nativeName: "中国",
    flag: "🇨🇳",
    tagline: "Jianzi, diabolo and courtyard games across generations.",
    summary:
      "A regionally aware archive of jianzi, diabolo, jump rope, shuttlecock games, school memories, traditional toys and changing neighbourhood play.",
    culturalNote:
      "Chinese childhoods differ across provinces, cities, villages, ethnic communities, dialects and generations. Mandarin names are paired with regional context where possible, and contributors are encouraged to record local names and rules.",
    accent: "lavender",
    contentStatus: "published",
    regions: [
      { slug: "beijing", name: "Beijing", note: "Hutong games, schoolyard play and seasonal toy traditions." },
      { slug: "shanghai", name: "Shanghai", note: "Longtang games, elastic-band skipping and city childhoods." },
      { slug: "guangdong", name: "Guangdong", note: "Cantonese playground culture, regional toys and food memories." },
      { slug: "sichuan", name: "Sichuan", note: "Courtyard games, shuttlecock play and mountain or basin childhoods." },
      { slug: "yunnan", name: "Yunnan", note: "Diverse ethnic traditions, outdoor games and village landscapes." },
      { slug: "xinjiang", name: "Xinjiang", note: "Regional and multilingual childhoods, courtyard play and seasonal games." },
    ],
    highlights: [
      {
        title: "Jianzi (毽子)",
        description:
          "A feathered shuttle is kept aloft with feet and legs in solo practice, circle play and highly skilled group routines.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Traditional games",
      },
      {
        title: "Diabolo (空竹)",
        description:
          "A spinning hourglass toy is balanced and tossed on a string, producing a hum that carries across a courtyard.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Traditional toys",
      },
      {
        title: "Jump rope and elastic skipping",
        description:
          "Long-rope group rhythms, paired elastic patterns and regional rhymes made skipping both cooperative and competitive.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Playground games",
      },
      {
        title: "School exercise and desk life",
        description:
          "Eye exercises, morning routines, pencil cases, classroom duty and the walk home are recorded with regional and generational context.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "School life",
      },
      {
        title: "Paper, bamboo and courtyard toys",
        description:
          "Paper folding, bamboo dragonflies, handmade kites, marbles and other small objects reveal local materials and intergenerational craft.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014"],
        category: "Traditional toys",
      },
      {
        title: "Neighbourhood evenings",
        description:
          "Shared courtyards, small stools, radio and television, homework clubs and multigenerational games after dinner.",
        decadeSlugs: ["1990-1994", "1995-1999", "2000-2004", "2005-2009", "2010-2014", "2015-2019"],
        category: "Family traditions",
      },
    ],
  },
];

export function getCountry(slug: string) {
  return countries.find((country) => country.slug === slug);
}

export function getCountryByCode(code: string) {
  return countries.find((country) => country.code === code);
}