import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "NostalgiaVerse Phase 1 terms and acceptable-use architecture.",
};

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);

  return (
    <InfoPage
      locale={locale}
      dictionary={dictionary}
      title={dictionary.footer.terms}
      description="The Phase 1 demo is an informational and entertainment prototype. These terms describe the intended service rules and must be reviewed before public launch."
      kicker="Using NostalgiaVerse"
      sections={[
        {
          title: "The demo service",
          body: [
            "Phase 1 provides original editorial content, game design briefs and browser-local quizzes. Accounts, payments and public community publishing are not enabled. Features marked as planned or in development are not yet available.",
          ],
        },
        {
          title: "Acceptable use",
          body: [
            "Do not use the service to harm children, harass others, publish private information, infringe copyright, distribute malware, scrape at abusive rates or promote dangerous real-world challenges.",
          ],
          bullets: [
            "No unsafe challenges or operational instructions for dangerous activities",
            "No sexual exploitation, grooming or child-endangering behaviour",
            "No hate, threats or targeted harassment",
            "No attempts to bypass authentication, moderation or rate limits",
          ],
        },
        {
          title: "Your contributions",
          body: [
            "When submissions open, you must have the right to share what you submit and must not include private addresses, phone numbers or precise locations. Public submissions may be reviewed, translated, moderated, hidden or removed under the content policy.",
          ],
        },
        {
          title: "Intellectual property",
          body: [
            "NostalgiaVerse branding, original code, illustrations and editorial content are protected by applicable law. Third-party names may be used only for factual cultural discussion where appropriate. No commercial game ROMs or protected media libraries are supplied.",
          ],
        },
        {
          title: "Memberships and payments",
          body: [
            "No paid membership is sold in Phase 1. Future prices will be shown before purchase, configured by country and currency and processed by a documented provider. Safety, privacy and account-deletion features will not be paywalled.",
          ],
        },
        {
          title: "Availability and liability",
          body: [
            "The demo is provided without a production service-level commitment. Game designs, cultural entries and safety information can change as they are reviewed. Nothing on the site should be treated as professional medical, legal, safeguarding or water-safety advice.",
          ],
        },
        {
          title: "Changes and contact",
          body: [
            "Material terms should be versioned and dated before launch. Continued use after a material change should be handled according to applicable law, with additional consent where required. A monitored contact and appeals process is a production requirement.",
          ],
        },
      ]}
      related={[
        { href: "/privacy", label: dictionary.footer.privacy },
        { href: "/child-safety", label: dictionary.footer.childSafety },
        { href: "/content-policy", label: dictionary.footer.contentPolicy },
      ]}
    />
  );
}
