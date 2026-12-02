import type { Locale } from "@/i18n/config";

export type CountryCode = "BD" | "IN" | "PK" | "US" | "GB" | "CN";
export type ContentStatus = "published" | "draft";
export type GameStatus = "design-ready" | "in-development" | "playable";
export type GameFamily =
  | "arcade"
  | "traditional"
  | "school-desk"
  | "river-village"
  | "board"
  | "simulation";

export interface Region {
  slug: string;
  name: string;
  note: string;
}

export interface CulturalItem {
  title: string;
  description: string;
  decadeSlugs: string[];
  category: string;
}

export interface Country {
  code: CountryCode;
  slug: string;
  name: string;
  nativeName: string;
  flag: string;
  tagline: string;
  summary: string;
  culturalNote: string;
  regions: Region[];
  highlights: CulturalItem[];
  accent: "orange" | "lavender" | "green" | "blue";
  contentStatus: ContentStatus;
}

export interface Decade {
  slug: string;
  label: string;
  startYear: number;
  endYear: number;
  summary: string;
  technology: string;
  play: string;
  school: string;
  culture: string;
}

export interface GameDesign {
  slug: string;
  title: string;
  family: GameFamily;
  summary: string;
  inspiration: string;
  objective: string;
  controls: { keyboard: string; touch: string };
  difficulty: string[];
  scoring: string;
  accessibility: string;
  safety: string;
  modes: string[];
  countryCodes: CountryCode[];
  decadeSlugs: string[];
  status: GameStatus;
  phase: number;
  accent: "orange" | "lavender" | "green" | "blue";
  featured?: boolean;
  premium?: boolean;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  countryCode: CountryCode;
  region?: string;
  decadeSlug: string;
  category: string;
  language: Locale;
  contributor: string;
  readingMinutes: number;
  relatedGameSlugs: string[];
  relatedArticleSlugs: string[];
  status: ContentStatus;
  featured?: boolean;
  licensing: string;
}

export interface Memory {
  slug: string;
  title: string;
  story: string;
  countryCode: CountryCode;
  region?: string;
  decadeSlug: string;
  category: string;
  language: Locale;
  displayName: string;
  featured?: boolean;
  isIllustrative: boolean;
  status: ContentStatus;
}

export interface Collection {
  slug: string;
  title: string;
  description: string;
  articleSlugs: string[];
  accent: "orange" | "lavender" | "green" | "blue";
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  slug: string;
  title: string;
  description: string;
  category: string;
  countryCode?: CountryCode;
  decadeSlug?: string;
  questions: QuizQuestion[];
  featured?: boolean;
}