import { PrismaClient, type ContentStatus, type GameKind, type RoleName } from "@prisma/client";
import {
  articles,
  countries,
  decades,
  games,
  memories,
  quizzes,
} from "../src/content";

const prisma = new PrismaClient();

const languageSeeds = [
  { code: "en", locale: "en", name: "English", nativeName: "English", direction: "LTR" as const, isDefault: true, sortOrder: 0 },
  { code: "bn", locale: "bn-BD", name: "Bangla", nativeName: "বাংলা", direction: "LTR" as const, sortOrder: 1 },
  { code: "hi", locale: "hi-IN", name: "Hindi", nativeName: "हिन्दी", direction: "LTR" as const, sortOrder: 2 },
  { code: "ur", locale: "ur-PK", name: "Urdu", nativeName: "اردو", direction: "RTL" as const, sortOrder: 3 },
  { code: "es", locale: "es", name: "Spanish", nativeName: "Español", direction: "LTR" as const, sortOrder: 4 },
  { code: "zh-CN", locale: "zh-CN", name: "Simplified Chinese", nativeName: "简体中文", direction: "LTR" as const, sortOrder: 5 },
];

const countryCurrencies: Record<string, string> = {
  BD: "BDT",
  IN: "INR",
  PK: "PKR",
  US: "USD",
  GB: "GBP",
  CN: "CNY",
};

const gameKindMap: Record<string, GameKind> = {
  arcade: "ARCADE",
  traditional: "TRADITIONAL",
  "school-desk": "TRADITIONAL",
  "river-village": "PUZZLE",
  board: "TRADITIONAL",
  simulation: "SIMULATION",
};

function contentStatus(value: string): ContentStatus {
  return value === "published" ? "PUBLISHED" : "DRAFT";
}

async function main() {
  console.log("Seeding NostalgiaVerse foundation content…");

  const roleNames: RoleName[] = ["USER", "EDITOR", "MODERATOR", "ADMINISTRATOR"];
  for (const [index, name] of roleNames.entries()) {
    await prisma.role.upsert({
      where: { name },
      update: { description: `${name.toLowerCase()} role` },
      create: {
        name,
        description: `${name.toLowerCase()} role`,
        isSystem: true,
      },
    });
    console.log(`  role ${index + 1}/${roleNames.length}: ${name}`);
  }

  for (const language of languageSeeds) {
    await prisma.language.upsert({
      where: { code: language.code },
      update: language,
      create: language,
    });
  }

  const countryIdByCode = new Map<string, string>();
  for (const [index, country] of countries.entries()) {
    const record = await prisma.country.upsert({
      where: { code: country.code },
      update: {
        slug: country.slug,
        name: country.name,
        nativeName: country.nativeName,
        flagEmoji: country.flag,
        summary: country.summary,
        description: country.culturalNote,
        currencyCode: countryCurrencies[country.code] ?? "USD",
        isActive: true,
        isFeatured: true,
        sortOrder: index,
        seoTitle: `${country.name} childhood memories`,
        seoDescription: country.summary,
      },
      create: {
        code: country.code,
        slug: country.slug,
        name: country.name,
        nativeName: country.nativeName,
        flagEmoji: country.flag,
        summary: country.summary,
        description: country.culturalNote,
        currencyCode: countryCurrencies[country.code] ?? "USD",
        isActive: true,
        isFeatured: true,
        sortOrder: index,
        seoTitle: `${country.name} childhood memories`,
        seoDescription: country.summary,
      },
    });
    countryIdByCode.set(country.code, record.code);

    for (const [regionIndex, region] of country.regions.entries()) {
      await prisma.region.upsert({
        where: {
          countryCode_slug: {
            countryCode: country.code,
            slug: region.slug,
          },
        },
        update: {
          name: region.name,
          description: region.note,
          sortOrder: regionIndex,
          isActive: true,
        },
        create: {
          countryCode: country.code,
          slug: region.slug,
          name: region.name,
          description: region.note,
          sortOrder: regionIndex,
          isActive: true,
        },
      });
    }
  }

  const decadeIdBySlug = new Map<string, string>();
  for (const [index, decade] of decades.entries()) {
    const record = await prisma.decade.upsert({
      where: { slug: decade.slug },
      update: {
        label: decade.label,
        startYear: decade.startYear,
        endYear: decade.endYear,
        summary: decade.summary,
        sortOrder: index,
      },
      create: {
        slug: decade.slug,
        label: decade.label,
        startYear: decade.startYear,
        endYear: decade.endYear,
        summary: decade.summary,
        sortOrder: index,
      },
    });
    decadeIdBySlug.set(decade.slug, record.id);
  }

  const categoryNames = Array.from(
    new Set([
      ...articles.map((article) => article.category),
      ...memories.map((memory) => memory.category),
      ...games.map((game) => game.family),
    ]),
  );
  const categoryIdBySlug = new Map<string, string>();
  for (const [index, name] of categoryNames.entries()) {
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const scope = articles.some((article) => article.category === name)
      ? "ARTICLE"
      : memories.some((memory) => memory.category === name)
        ? "MEMORY"
        : "GAME";
    const record = await prisma.category.upsert({
      where: { slug },
      update: { name, scope, sortOrder: index, isActive: true },
      create: { slug, name, scope, sortOrder: index, isActive: true },
    });
    categoryIdBySlug.set(slug, record.id);
  }

  const gameIdBySlug = new Map<string, string>();
  for (const [index, game] of games.entries()) {
    const categorySlug = game.family
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const record = await prisma.game.upsert({
      where: { slug: game.slug },
      update: {
        title: game.title,
        summary: game.summary,
        description: game.inspiration,
        instructions: game.objective,
        controls: game.controls,
        kind: gameKindMap[game.family] ?? "ARCADE",
        status: "PUBLISHED",
        categoryId: categoryIdBySlug.get(categorySlug),
        isPremium: game.premium ?? false,
        isFeatured: game.featured ?? false,
        minAge: 6,
        sortOrder: index,
        publishedAt: new Date(),
      },
      create: {
        slug: game.slug,
        title: game.title,
        summary: game.summary,
        description: game.inspiration,
        instructions: game.objective,
        controls: game.controls,
        kind: gameKindMap[game.family] ?? "ARCADE",
        status: "PUBLISHED",
        categoryId: categoryIdBySlug.get(categorySlug),
        isPremium: game.premium ?? false,
        isFeatured: game.featured ?? false,
        minAge: 6,
        sortOrder: index,
        publishedAt: new Date(),
      },
    });
    gameIdBySlug.set(game.slug, record.id);

    for (const countryCode of game.countryCodes) {
      if (!countryIdByCode.has(countryCode)) continue;
      await prisma.gameCountry.upsert({
        where: {
          gameId_countryCode: { gameId: record.id, countryCode },
        },
        update: {},
        create: { gameId: record.id, countryCode },
      });
    }

    for (const decadeSlug of game.decadeSlugs) {
      const decadeId = decadeIdBySlug.get(decadeSlug);
      if (!decadeId) continue;
      await prisma.gameDecade.upsert({
        where: {
          gameId_decadeId: { gameId: record.id, decadeId },
        },
        update: {},
        create: { gameId: record.id, decadeId },
      });
    }
  }

  const articleIdBySlug = new Map<string, string>();
  for (const article of articles) {
    const categorySlug = article.category
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const record = await prisma.article.upsert({
      where: { slug: article.slug },
      update: {
        title: article.title,
        excerpt: article.excerpt,
        body: article.body.join("\n\n"),
        countryCode: article.countryCode,
        decadeId: decadeIdBySlug.get(article.decadeSlug),
        categoryId: categoryIdBySlug.get(categorySlug),
        languageCode: article.language,
        contributorName: article.contributor,
        sourceNotes: article.licensing,
        status: contentStatus(article.status),
        visibility: "PUBLIC",
        isFeatured: article.featured ?? false,
        publishedAt: article.status === "published" ? new Date() : null,
      },
      create: {
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        body: article.body.join("\n\n"),
        countryCode: article.countryCode,
        decadeId: decadeIdBySlug.get(article.decadeSlug),
        categoryId: categoryIdBySlug.get(categorySlug),
        languageCode: article.language,
        contributorName: article.contributor,
        sourceNotes: article.licensing,
        status: contentStatus(article.status),
        visibility: "PUBLIC",
        isFeatured: article.featured ?? false,
        publishedAt: article.status === "published" ? new Date() : null,
      },
    });
    articleIdBySlug.set(article.slug, record.id);
  }

  for (const article of articles) {
    const articleId = articleIdBySlug.get(article.slug);
    if (!articleId) continue;
    await prisma.article.update({
      where: { id: articleId },
      data: {
        relatedGames: {
          set: article.relatedGameSlugs
            .map((slug) => gameIdBySlug.get(slug))
            .filter((id): id is string => Boolean(id))
            .map((id) => ({ id })),
        },
      },
    });
  }

  const memoryIdBySlug = new Map<string, string>();
  for (const memory of memories) {
    const categorySlug = memory.category
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const record = await prisma.memory.upsert({
      where: { slug: memory.slug },
      update: {
        title: memory.title,
        story: memory.story,
        countryCode: memory.countryCode,
        decadeId: decadeIdBySlug.get(memory.decadeSlug),
        categoryId: categoryIdBySlug.get(categorySlug),
        languageCode: memory.language,
        authorDisplayName: memory.displayName,
        status: contentStatus(memory.status),
        visibility: "PUBLIC",
        isFeatured: memory.featured ?? false,
        contributorTermsVersion: "demo-1",
        contributorAcceptedAt: new Date(),
        publishedAt: memory.status === "published" ? new Date() : null,
      },
      create: {
        slug: memory.slug,
        title: memory.title,
        story: memory.story,
        countryCode: memory.countryCode,
        decadeId: decadeIdBySlug.get(memory.decadeSlug),
        categoryId: categoryIdBySlug.get(categorySlug),
        languageCode: memory.language,
        authorDisplayName: memory.displayName,
        status: contentStatus(memory.status),
        visibility: "PUBLIC",
        isFeatured: memory.featured ?? false,
        contributorTermsVersion: "demo-1",
        contributorAcceptedAt: new Date(),
        publishedAt: memory.status === "published" ? new Date() : null,
      },
    });
    memoryIdBySlug.set(memory.slug, record.id);
  }

  for (const article of articles) {
    const articleId = articleIdBySlug.get(article.slug);
    if (!articleId) continue;
    const relatedMemoryIds = memories
      .filter(
        (memory) =>
          memory.countryCode === article.countryCode ||
          memory.category === article.category,
      )
      .slice(0, 3)
      .map((memory) => memoryIdBySlug.get(memory.slug))
      .filter((id): id is string => Boolean(id))
      .map((id) => ({ id }));
    await prisma.article.update({
      where: { id: articleId },
      data: { memories: { set: relatedMemoryIds } },
    });
  }

  const freePlan = await prisma.plan.upsert({
    where: { code: "free" },
    update: {
      name: "Free",
      description: "Core games, public library, country exploration and daily quizzes.",
      features: [
        "selected_games",
        "public_library",
        "country_explorer",
        "daily_quizzes",
        "safe_community",
      ],
      limits: { favourites: 20, collections: 3 },
      isActive: true,
      sortOrder: 0,
    },
    create: {
      code: "free",
      name: "Free",
      description: "Core games, public library, country exploration and daily quizzes.",
      features: [
        "selected_games",
        "public_library",
        "country_explorer",
        "daily_quizzes",
        "safe_community",
      ],
      limits: { favourites: 20, collections: 3 },
      isActive: true,
      sortOrder: 0,
    },
  });

  await prisma.plan.upsert({
    where: { code: "premium" },
    update: {
      name: "Premium",
      description: "Additional games, modes, collections and quiz packs. Pricing is configured separately.",
      features: [
        "additional_games",
        "special_modes",
        "exclusive_collections",
        "custom_themes",
        "advanced_achievements",
        "ad_free",
        "expanded_collections",
      ],
      limits: { favourites: 500, collections: 100 },
      isActive: true,
      sortOrder: 1,
    },
    create: {
      code: "premium",
      name: "Premium",
      description: "Additional games, modes, collections and quiz packs. Pricing is configured separately.",
      features: [
        "additional_games",
        "special_modes",
        "exclusive_collections",
        "custom_themes",
        "advanced_achievements",
        "ad_free",
        "expanded_collections",
      ],
      limits: { favourites: 500, collections: 100 },
      isActive: true,
      sortOrder: 1,
    },
  });

  await prisma.planPrice.upsert({
    where: {
      planId_countryCode_currencyCode_interval: {
        planId: freePlan.id,
        countryCode: "US",
        currencyCode: "USD",
        interval: "MONTH",
      },
    },
    update: { amountMinor: 0, isActive: true },
    create: {
      planId: freePlan.id,
      countryCode: "US",
      currencyCode: "USD",
      interval: "MONTH",
      amountMinor: 0,
      isActive: true,
    },
  });

  for (const quiz of quizzes) {
    const categorySlug = quiz.category
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    const record = await prisma.quiz.upsert({
      where: { slug: quiz.slug },
      update: {
        title: quiz.title,
        description: quiz.description,
        countryCode: quiz.countryCode,
        decadeId: quiz.decadeSlug
          ? decadeIdBySlug.get(quiz.decadeSlug)
          : undefined,
        categoryId: categoryIdBySlug.get(categorySlug),
        languageCode: "en",
        passingScore: 60,
        status: "PUBLISHED",
        publishedAt: new Date(),
      },
      create: {
        slug: quiz.slug,
        title: quiz.title,
        description: quiz.description,
        countryCode: quiz.countryCode,
        decadeId: quiz.decadeSlug
          ? decadeIdBySlug.get(quiz.decadeSlug)
          : undefined,
        categoryId: categoryIdBySlug.get(categorySlug),
        languageCode: "en",
        passingScore: 60,
        status: "PUBLISHED",
        publishedAt: new Date(),
      },
    });

    await prisma.question.deleteMany({ where: { quizId: record.id } });
    for (const [questionIndex, question] of quiz.questions.entries()) {
      await prisma.question.create({
        data: {
          quizId: record.id,
          type: "MULTIPLE_CHOICE",
          prompt: question.prompt,
          explanation: question.explanation,
          points: 1,
          sortOrder: questionIndex,
          answers: {
            create: question.options.map((option, optionIndex) => ({
              text: option,
              isCorrect: optionIndex === question.correctIndex,
              sortOrder: optionIndex,
            })),
          },
        },
      });
    }
  }

  console.log("Seed complete:");
  console.log(`  ${languageSeeds.length} languages`);
  console.log(`  ${countries.length} countries and regions`);
  console.log(`  ${decades.length} decades`);
  console.log(`  ${games.length} game records`);
  console.log(`  ${articles.length} articles`);
  console.log(`  ${memories.length} illustrative memories`);
  console.log(`  ${quizzes.length} quizzes with questions`);
  console.log("  free and premium plans (no premium price invented)");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
