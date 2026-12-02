import {
  articles,
  countries,
  decades,
  games,
  memories,
  quizzes,
} from "@/content";

export type SearchResultType =
  | "country"
  | "decade"
  | "game"
  | "article"
  | "memory"
  | "quiz";

export interface SearchResult {
  type: SearchResultType;
  title: string;
  description: string;
  href: string;
  countryCode?: string;
  decadeSlug?: string;
  category?: string;
  score: number;
}

interface SearchEntry extends Omit<SearchResult, "score"> {
  keywords: string;
}

const entries: SearchEntry[] = [
  ...countries.map((country) => ({
    type: "country" as const,
    title: country.name,
    description: country.tagline,
    href: `/countries/${country.slug}`,
    countryCode: country.code,
    category: "Country",
    keywords: [
      country.name,
      country.nativeName,
      country.summary,
      country.culturalNote,
      ...country.regions.map((region) => `${region.name} ${region.note}`),
      ...country.highlights.map(
        (item) => `${item.title} ${item.description} ${item.category}`,
      ),
    ].join(" "),
  })),
  ...decades.map((decade) => ({
    type: "decade" as const,
    title: decade.label,
    description: decade.summary,
    href: `/decades/${decade.slug}`,
    decadeSlug: decade.slug,
    category: "Decade",
    keywords: [
      decade.label,
      decade.summary,
      decade.technology,
      decade.play,
      decade.school,
      decade.culture,
    ].join(" "),
  })),
  ...games.map((game) => ({
    type: "game" as const,
    title: game.title,
    description: game.summary,
    href: `/games/${game.slug}`,
    countryCode: game.countryCodes[0],
    decadeSlug: game.decadeSlugs[0],
    category: game.family,
    keywords: [
      game.title,
      game.summary,
      game.inspiration,
      game.objective,
      game.family,
      ...game.modes,
    ].join(" "),
  })),
  ...articles.map((article) => ({
    type: "article" as const,
    title: article.title,
    description: article.excerpt,
    href: `/library/${article.slug}`,
    countryCode: article.countryCode,
    decadeSlug: article.decadeSlug,
    category: article.category,
    keywords: [
      article.title,
      article.excerpt,
      article.category,
      article.region ?? "",
      ...article.body,
    ].join(" "),
  })),
  ...memories.map((memory) => ({
    type: "memory" as const,
    title: memory.title,
    description: memory.story,
    href: `/memory-wall/${memory.slug}`,
    countryCode: memory.countryCode,
    decadeSlug: memory.decadeSlug,
    category: memory.category,
    keywords: [
      memory.title,
      memory.story,
      memory.category,
      memory.region ?? "",
    ].join(" "),
  })),
  ...quizzes.map((quiz) => ({
    type: "quiz" as const,
    title: quiz.title,
    description: quiz.description,
    href: `/quizzes/${quiz.slug}`,
    countryCode: quiz.countryCode,
    decadeSlug: quiz.decadeSlug,
    category: quiz.category,
    keywords: [
      quiz.title,
      quiz.description,
      quiz.category,
      ...quiz.questions.map(
        (question) => `${question.prompt} ${question.explanation}`,
      ),
    ].join(" "),
  })),
];

export function normalizeSearch(value: string) {
  return value
    .normalize("NFKD")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function searchContent(
  query: string,
  filters: {
    countryCode?: string;
    decadeSlug?: string;
    type?: string;
    category?: string;
  } = {},
) {
  const normalized = normalizeSearch(query);
  const terms = normalized.split(/\s+/).filter(Boolean);

  return entries
    .filter((entry) => {
      if (filters.countryCode && entry.countryCode !== filters.countryCode) {
        return false;
      }
      if (filters.decadeSlug && entry.decadeSlug !== filters.decadeSlug) {
        return false;
      }
      if (filters.type && entry.type !== filters.type) return false;
      if (
        filters.category &&
        entry.category?.toLowerCase() !== filters.category.toLowerCase()
      ) {
        return false;
      }
      return true;
    })
    .map((entry) => {
      if (terms.length === 0) return { ...entry, score: 1 };
      const title = normalizeSearch(entry.title);
      const description = normalizeSearch(entry.description);
      const keywords = normalizeSearch(entry.keywords);
      let score = 0;
      let matchedTerms = 0;
      for (const term of terms) {
        const inTitle = title.includes(term);
        const inDescription = description.includes(term);
        const inKeywords = keywords.includes(term);
        if (!inTitle && !inDescription && !inKeywords) continue;
        matchedTerms += 1;
        if (title === term) score += 100;
        else if (title.startsWith(term)) score += 50;
        else if (inTitle) score += 30;
        if (inDescription) score += 12;
        if (inKeywords) score += 6;
      }
      // Every meaningful term must match somewhere. This prevents a nonsense
      // hyphenated query from matching on common fragments such as "a" or "not".
      if (matchedTerms !== terms.length) return { ...entry, score: 0 };
      if (terms.every((term) => keywords.includes(term))) score += 15;
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.title.localeCompare(b.title),
    )
    .slice(0, 60);
}

export function searchSuggestions() {
  return [
    "Marbles",
    "School lunch",
    "Bangladesh",
    "Pen Fight",
    "River memories",
    "1990s",
  ];
}