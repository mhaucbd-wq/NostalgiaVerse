import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/i18n";
import { isLocale, type Locale } from "@/i18n/config";
import { Breadcrumbs, PageHero } from "@/components/ui";
import {
  BookIcon,
  CompassIcon,
  GamepadIcon,
  GlobeIcon,
  LockIcon,
  ShieldIcon,
  UsersIcon,
} from "@/components/icons";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dictionary = await getDictionary(locale);
  return { title: dictionary.pages.adminTitle, robots: { index: false } };
}

export default async function AdminPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale: Locale = rawLocale;
  const dictionary = await getDictionary(locale);

  const modules = [
    { icon: UsersIcon, title: "Users and roles", text: "User, editor, moderator and administrator roles with scoped permissions." },
    { icon: GlobeIcon, title: "Countries and regions", text: "Add countries, regional context, currencies and translated landing pages without route changes." },
    { icon: BookIcon, title: "Articles and translations", text: "Draft, review, publish, archive and translate editorial content with attribution." },
    { icon: GamepadIcon, title: "Games and assets", text: "Manage game metadata, instructions, age guidance, premium flags and licensed media." },
    { icon: CompassIcon, title: "Quizzes", text: "Build questions, answers, explanations, categories, daily quizzes and scoring rules." },
    { icon: ShieldIcon, title: "Moderation", text: "Review memories, comments and uploads; action reports; record every decision in an audit log." },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        dictionary={dictionary}
        title={dictionary.pages.adminTitle}
        description="A role-based content and moderation architecture. The admin area is intentionally locked until secure authentication and authorisation are implemented in Phase 5."
        kicker="Phase 5 · Protected area"
        icon={<LockIcon size={64} />}
        breadcrumbs={[{ label: dictionary.nav.admin }]}
      />
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="mb-10 rounded-3xl border-2 border-ink bg-night p-6 text-[#f8efdb]">
          <div className="flex items-start gap-4">
            <LockIcon size={29} className="mt-0.5 shrink-0 text-orange" />
            <div>
              <h2 className="font-display text-2xl font-black">
                No public admin controls
              </h2>
              <p className="mt-2 max-w-4xl text-sm leading-7 text-[#c9bed5]">
                This page is an architecture preview, not a login bypass. Production
                admin routes require server-side sessions, role checks, CSRF
                protection, rate limiting and audit logging. Content management will
                be enabled only after those controls are tested.
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {modules.map((module) => {
            const Icon = module.icon;
            return (
              <section key={module.title} className="retro-card-sm rounded-3xl p-6">
                <Icon size={27} className="text-orange" />
                <h2 className="mt-4 font-display text-xl font-black">{module.title}</h2>
                <p className="mt-3 text-sm leading-6 text-muted">{module.text}</p>
              </section>
            );
          })}
        </div>
        <div className="mt-10 table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>Administrator</th>
                <th>Editor</th>
                <th>Moderator</th>
                <th>User</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Manage system settings", "Yes", "No", "No", "No"],
                ["Publish editorial content", "Yes", "Yes", "No", "No"],
                ["Review public memories", "Yes", "Optional", "Yes", "No"],
                ["Manage users and roles", "Yes", "No", "Limited", "No"],
                ["Submit personal memories", "Yes", "Yes", "Yes", "Phase 4"],
                ["Play public games and quizzes", "Yes", "Yes", "Yes", "Yes"],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, index) => (
                    <td key={`${row[0]}-${index}`} className={index === 0 ? "font-extrabold" : "text-muted"}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
