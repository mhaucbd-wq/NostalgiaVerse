import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Privacy",
  description: "NostalgiaVerse privacy architecture and data-minimisation commitments.",
};

export default async function PrivacyPage({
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
      title={dictionary.footer.privacy}
      description="Privacy is a product requirement, not a premium add-on. The platform is designed to collect less, expose less and give members meaningful control."
      kicker="Trust & safety"
      sections={[
        {
          title: "Data we aim to collect",
          body: [
            "The Phase 1 demo does not require an account and does not collect names, email addresses or precise locations. Quiz best scores are stored in your browser's local storage and can be removed by clearing site data.",
            "When accounts are introduced, the target is the minimum information needed to operate the service: an email address or approved guardian-managed credential, a display name, authentication records and the preferences the member chooses to save.",
          ],
          bullets: [
            "No precise public location sharing",
            "No behavioural advertising targeted at children",
            "No sale of children's personal information",
            "No public display of email addresses",
          ],
        },
        {
          title: "Age-appropriate defaults",
          body: [
            "Age bands are used to apply safety defaults rather than to build advertising profiles. Child and teen accounts are private by default, do not have unrestricted private messaging and require moderation before public submissions appear.",
          ],
          bullets: [
            "Private profile and memory defaults",
            "Leaderboard participation is opt-in",
            "Public comments can be restricted by age band",
            "Direct messaging is disabled for younger users",
          ],
        },
        {
          title: "Retention and deletion",
          body: [
            "The data model includes account status, deletion request timestamps and retention-aware relationships. Phase 5 must implement a tested deletion workflow that removes or anonymises personal data while preserving legally required financial and moderation records for documented periods.",
            "Uploaded media should be deleted from object storage when the associated record is permanently removed, subject to backup expiry and lawful retention requirements.",
          ],
        },
        {
          title: "Uploads and metadata",
          body: [
            "Future image uploads are limited to approved image formats and size limits. Files should be re-encoded, stripped of EXIF metadata, scanned and held for moderation before public display. Original binaries belong in private object storage, not in PostgreSQL records.",
          ],
        },
        {
          title: "Analytics and cookies",
          body: [
            "The current demo uses no analytics or advertising cookies. A theme preference and language choice may be stored locally or in a functional cookie. Any future analytics must be privacy-conscious, documented and configured with child-appropriate restrictions.",
          ],
        },
        {
          title: "Your controls",
          body: [
            "Phase 5 account controls are planned for profile visibility, language, country, leaderboard participation, email preferences, data export and account deletion. Safety and privacy controls will never be placed behind a premium paywall.",
          ],
        },
      ]}
      related={[
        { href: "/child-safety", label: dictionary.footer.childSafety },
        { href: "/terms", label: dictionary.footer.terms },
        { href: "/content-policy", label: dictionary.footer.contentPolicy },
      ]}
    />
  );
}
