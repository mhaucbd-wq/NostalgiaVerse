import { CollectionLandingPage } from "@/components/content-pages";

export default async function TraditionalGamesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { locale } = await params;
  return <CollectionLandingPage locale={locale} kind="traditional" searchParams={searchParams} />;
}
