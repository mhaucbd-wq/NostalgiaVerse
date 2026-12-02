import type { MetadataRoute } from "next";
import {
  articles,
  countries,
  decadeGroups,
  decades,
  games,
  memories,
  quizzes,
} from "@/content";
import { localeMeta, locales } from "@/i18n/config";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

function absolute(path: string) {
  return new URL(path, siteUrl).toString();
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/countries",
    "/decades",
    "/games",
    "/library",
    "/playground",
    "/school-life",
    "/childhood-objects",
    "/traditional-games",
    "/rivers-village",
    "/quizzes",
    "/memory-wall",
    "/community",
    "/premium",
    "/roadmap",
    "/privacy",
    "/child-safety",
    "/content-policy",
    "/terms",
  ];

  const detailPaths = [
    ...countries.map((country) => `/countries/${country.slug}`),
    ...decades.map((decade) => `/decades/${decade.slug}`),
    ...decadeGroups.map((group) => `/decades/era/${group.slug}`),
    ...games.map((game) => `/games/${game.slug}`),
    ...articles.map((article) => `/library/${article.slug}`),
    ...memories.map((memory) => `/memory-wall/${memory.slug}`),
    ...quizzes.map((quiz) => `/quizzes/${quiz.slug}`),
  ];

  const paths = [...staticPaths, ...detailPaths];
  const now = new Date();

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: absolute(`/${locale}${path}`),
      lastModified: now,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path.split("/").length <= 2 ? 0.8 : 0.6,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alternate) => [
            localeMeta[alternate].intl,
            absolute(`/${alternate}${path}`),
          ]),
        ),
      },
    })),
  );
}
