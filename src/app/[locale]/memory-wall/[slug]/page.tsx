import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getMemory, memories } from "@/content";
import { MemoryDetailPage } from "@/components/content-pages";

export function generateStaticParams() {
  return memories.map((memory) => ({ slug: memory.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const memory = getMemory(slug);
  if (!memory) return {};
  return { title: memory.title, description: memory.story.slice(0, 160) };
}

export default async function MemoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  if (!getMemory(slug)) notFound();
  return <MemoryDetailPage locale={locale} slug={slug} />;
}
