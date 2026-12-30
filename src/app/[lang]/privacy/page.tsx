import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { PolicySections } from "@/components/privacy/PolicySections";
import { PrivacyAside } from "@/components/privacy/PrivacyAside";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import { tr } from "@/content/home";
import { ctaImage, glance, hero, policy, sections } from "@/content/privacy";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Comment GMA Consulting collecte, utilise et protège vos données personnelles.",
};

export default async function PrivacyPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const dict = await getDictionary();
  const page = dict.pages.privacy;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);
  const fmt = new Intl.DateTimeFormat(lang === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const date = (iso: string) => fmt.format(new Date(`${iso}T00:00:00Z`));
  const contactHref = pageHref(base, "contact");

  return (
    <>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        titleAccent={page.titleAccent}
        text={page.text}
        image={hero.image}
        focus="wideRightDim"
        mobileImage={hero.mobileImage}
        breadcrumb={{ home: dict.nav.home, href: base, items: [page.breadcrumb] }}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
          <div className="min-w-0">
            <Reveal variant="left">
              <Eyebrow>{page.introEyebrow}</Eyebrow>
              <SectionTitle className="mt-2">{page.introTitle}</SectionTitle>
              <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75">{page.introText}</p>
            </Reveal>
            <div className="mt-8">
              <PolicySections sections={sections.map((s) => ({ icon: s.icon, title: t(s.title), text: t(s.text) }))} />
            </div>
          </div>

          <PrivacyAside
            glanceTitle={page.glance}
            glance={glance.map(t)}
            question={{ title: page.questionTitle, text: page.questionText, button: page.questionButton, href: contactHref }}
            details={{
              title: page.details,
              rows: [
                { label: page.effective, value: date(policy.effective) },
                { label: page.updated, value: date(policy.updated) },
                { label: page.version, value: policy.version },
              ],
            }}
          />
        </div>
      </section>

      <TailoredCta
        image={ctaImage}
        title={page.ctaTitle}
        titleAccent={page.ctaAccent}
        titleEnd={page.ctaEnd}
        text={page.ctaText}
        button={page.ctaButton}
        href={contactHref}
      />
    </>
  );
}
