import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Child safety",
  description: "NostalgiaVerse child-protection, moderation and safe-play architecture.",
};

export default async function ChildSafetyPage({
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
      title={dictionary.footer.childSafety}
      description="NostalgiaVerse is designed for intergenerational use. Children need stronger defaults, less data exposure and more careful moderation than adults."
      kicker="Safety by design"
      sections={[
        {
          title: "Private by default",
          body: [
            "Child and teen profiles, memories and leaderboard participation default to private. Public interaction is limited, age-appropriate and subject to moderation. There is no unrestricted private messaging for children.",
          ],
        },
        {
          title: "Moderated public contributions",
          body: [
            "Public memories, comments, images and profile changes can be held for review before publication. The moderation model records the action, actor, reason and related report so decisions can be reviewed and appealed.",
          ],
          bullets: [
            "Child-safety reports receive the highest priority",
            "Dangerous-activity reports are reviewed for challenge or tutorial framing",
            "Personal information can be removed before publication",
            "Repeat abuse can lead to suspension",
          ],
        },
        {
          title: "Safe games and activities",
          body: [
            "Games use fictional digital tokens, original code and age-appropriate mechanics. They do not require real-world dares, precise location sharing, contact with strangers or the use of sharp objects.",
          ],
          bullets: [
            "Pen Fight uses virtual tokens only",
            "River games use fictional maps and non-hazardous puzzles",
            "No rewards for physical aggression or classroom disruption",
            "No public chat in the initial game releases",
          ],
        },
        {
          title: "Water memories without challenges",
          body: [
            "Personal stories may include difficult or risky experiences because honest history matters. Editors must ensure those stories are framed as memories, not recommendations. The platform does not provide instructions for jumping into unknown rivers or ponds and does not turn dangerous experiences into competitions.",
          ],
        },
        {
          title: "Reporting and escalation",
          body: [
            "Report reasons include child safety, dangerous activity, personal information, harassment, sexual content, violence, copyright and other concerns. Phase 4 must add accessible reporting controls, moderator queues, escalation and an appeal path.",
          ],
        },
        {
          title: "Parents, guardians and educators",
          body: [
            "Adults should help younger children choose what to share, avoid identifying school or home details and talk about the difference between a historical memory and a safe present-day choice. The platform should provide clear guidance without shifting all responsibility to families.",
          ],
        },
        {
          title: "Launch requirements",
          body: [
            "Before real child accounts are enabled, the service needs qualified legal review in launch countries, documented guardian-consent decisions, safeguarding procedures, moderator training, incident response and tested deletion and retention controls.",
          ],
        },
      ]}
      related={[
        { href: "/privacy", label: dictionary.footer.privacy },
        { href: "/content-policy", label: dictionary.footer.contentPolicy },
        { href: "/community", label: dictionary.nav.community },
      ]}
    />
  );
}
