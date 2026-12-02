import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Content and licensing policy",
  description: "NostalgiaVerse original content, contributor licensing, cultural review and takedown policy.",
};

export default async function ContentPolicyPage({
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
      title={dictionary.footer.contentPolicy}
      description="NostalgiaVerse uses original implementations and properly licensed media. Cultural memory should be shared with attribution, context and respect."
      kicker="Original work, clear permissions"
      sections={[
        {
          title: "Games and software",
          body: [
            "All game code and visual designs in this project are original implementations. The platform does not distribute commercial ROMs, copied game code, protected characters, logos, music or proprietary artwork. Genre inspiration is not a licence to copy protected expression.",
          ],
        },
        {
          title: "Editorial media",
          body: [
            "Images, audio and video must be original, public domain or used under a documented compatible licence. Each media record should include source, licence, attribution, alt text and moderation status. Large media files belong in object storage, not database records.",
          ],
        },
        {
          title: "Contributor agreement",
          body: [
            "Phase 4 submissions will require a contributor agreement. Contributors should retain ownership of their stories and photographs while granting NostalgiaVerse a clear, limited licence to host, display, translate and moderate the submitted material for the service.",
            "Contributors must confirm they have the right to share the material and permission for identifiable people where appropriate. The agreement must be presented in plain language and translated before launch.",
          ],
        },
        {
          title: "Cultural accuracy and diversity",
          body: [
            "Country pages are starting points, not claims of a single national childhood. Editors should review regional names, rules, translations and historical context with people who know the culture. Corrections and alternative versions are welcome.",
          ],
          bullets: [
            "Record broad region and decade where known",
            "Avoid stereotypes and universal claims",
            "Credit community and family sources appropriately",
            "Do not expose private locations or identifying details about children",
          ],
        },
        {
          title: "Copyright reports and takedowns",
          body: [
            "The production service needs a documented copyright contact, report form, evidence requirements, response process and counter-notice procedure. Reported material can be hidden while a claim is reviewed. Repeat infringement should lead to account restrictions.",
          ],
        },
        {
          title: "Safety and historical memories",
          body: [
            "Risky experiences may be described as personal history when there is cultural value, but they must not be framed as instructions, dares or challenges. Editors can add context, remove dangerous operational detail and reject content that encourages harm.",
          ],
        },
      ]}
      related={[
        { href: "/child-safety", label: dictionary.footer.childSafety },
        { href: "/terms", label: dictionary.footer.terms },
        { href: "/library", label: dictionary.nav.library },
      ]}
    />
  );
}
