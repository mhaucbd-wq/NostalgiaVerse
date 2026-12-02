import type { Decade } from "./types";

export const decades: Decade[] = [
  {
    slug: "1990-1994",
    label: "1990–1994",
    startYear: 1990,
    endYear: 1994,
    summary:
      "A world of shared landlines, Saturday schedules, cartridge labels, courtyard tournaments and toys that lived in biscuit tins.",
    technology: "Arcade cabinets, cartridge consoles, cassette players, film cameras and the family desktop computer.",
    play: "Outdoor games remained central, while handheld toys and home consoles created new after-school rituals.",
    school: "Exercise books, fountain and ballpoint pens, pencil cases, chalkboards and playground lore passed hand to hand.",
    culture: "Local television, comics, rental shops, neighbourhood festivals and the first global wave of 1990s youth culture.",
  },
  {
    slug: "1995-1999",
    label: "1995–1999",
    startYear: 1995,
    endYear: 1999,
    summary:
      "The late nineties mixed playground traditions with 3D game worlds, collectible crazes, dial-up tones and millennium countdowns.",
    technology: "32-bit and early 3D consoles, dial-up internet, pagers, compact discs, early camera phones and transparent electronics.",
    play: "Collectible cards and virtual pets sat beside marbles, cricket, hopscotch, gilli danda and football in the street.",
    school: "Gel pens, sticker albums, notebook games, school discos and the last years before homework routinely moved online.",
    culture: "Music television, blockbuster toys, handheld gaming, global sports icons and the approach of a new millennium.",
  },
  {
    slug: "2000-2004",
    label: "2000–2004",
    startYear: 2000,
    endYear: 2004,
    summary:
      "A new millennium arrived with DVD cases, cyber cafés, polyphonic ringtones, messenger statuses and one more game before dinner.",
    technology: "DVD players, early broadband, cyber cafés, camera phones, MP3 players and increasingly powerful handheld consoles.",
    play: "Neighbourhood play remained strong while online games, handheld worlds and local-network matches entered the routine.",
    school: "Gel pens, pencil-case trades, notebook football, lunchtime clubs and the first school computer-room memories.",
    culture: "Global pop, reality television, handheld connectivity, new animation and the everyday optimism of early-2000s design.",
  },
  {
    slug: "2005-2009",
    label: "2005–2009",
    startYear: 2005,
    endYear: 2009,
    summary:
      "The late 2000s lived between the playground and the profile page, with music players, motion controls and social networks in their youth.",
    technology: "Early smartphones, social networks, video-sharing sites, motion controllers, flat screens and pocket music libraries.",
    play: "Active console games returned to living rooms while traditional outdoor games continued in schoolyards and neighbourhoods.",
    school: "USB sticks, interactive whiteboards, lunchtime clubs, homework platforms and the careful decoration of notebooks and bags.",
    culture: "User-generated video, global franchises, ringtone pop, casual games and a faster exchange of playground trends.",
  },
  {
    slug: "2010-2014",
    label: "2010–2014",
    startYear: 2010,
    endYear: 2014,
    summary:
      "Touchscreens became ordinary, indie games flourished and a childhood could move seamlessly between the courtyard and the cloud.",
    technology: "Tablets, app stores, streaming video, social photo sharing, indie game storefronts and high-definition handhelds.",
    play: "Mobile puzzle games and creative sandboxes joined football, cricket, skipping and traditional games in the weekly routine.",
    school: "Tablets, learning platforms, laptop trolleys, maker clubs and the first generation to grow up with ubiquitous touchscreens.",
    culture: "Indie games, streaming fandoms, maker culture, global memes and a new wave of independent animation and music.",
  },
  {
    slug: "2015-2019",
    label: "2015–2019",
    startYear: 2015,
    endYear: 2019,
    summary:
      "The late 2010s mixed creative online worlds with a renewed affection for outdoor play, retro design and childhood rediscovery.",
    technology: "Nintendo-style hybrid play, 4K streaming, voice assistants, creative coding tools and increasingly powerful mobile devices.",
    play: "Building and survival sandboxes, party games and location-based play sat beside a revival of board games and playground classics.",
    school: "Coding clubs, digital portfolios, collaborative documents, esports conversations and a new focus on wellbeing and online citizenship.",
    culture: "Retro revivals, independent creators, global streaming, nostalgia for the 1990s and 2000s, and playful pixel-inspired design.",
  },
];

export const decadeGroups = [
  { slug: "1990s", label: "1990s", decadeSlugs: ["1990-1994", "1995-1999"] },
  { slug: "2000s", label: "2000s", decadeSlugs: ["2000-2004", "2005-2009"] },
  { slug: "2010s", label: "2010s", decadeSlugs: ["2010-2014", "2015-2019"] },
];

export function getDecade(slug: string) {
  return decades.find((decade) => decade.slug === slug);
}