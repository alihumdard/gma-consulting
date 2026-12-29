import type { Metadata } from "next";
import { lang as langParam } from "next/root-params";
import { ContactAside } from "@/components/contact/ContactAside";
import { FindUs } from "@/components/contact/FindUs";
import { RequestForm } from "@/components/forms/RequestForm";
import { TailoredCta } from "@/components/services/TailoredCta";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Eyebrow, SectionTitle } from "@/components/site/SectionHeading";
import { tr } from "@/content/home";
import { ctaImage, hero, hours, mapQuery, subjects, topics } from "@/content/contact";
import { defaultLocale, hasLocale } from "@/lib/i18n";
import { pageHref } from "@/lib/links";
import { getSettings } from "@/lib/settings";
import { getDictionary } from "../dictionaries";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contactez GMA Consulting à Niamey : téléphone, e-mail, adresse et formulaire de contact.",
};

export default async function ContactPage() {
  const raw = await langParam();
  const lang = raw && hasLocale(raw) ? raw : defaultLocale;
  const [dict, settings] = await Promise.all([getDictionary(), getSettings(lang)]);
  const page = dict.pages.contact;
  const base = `/${lang}`;
  const t = (v: { fr: string; en: string }) => tr(v, lang);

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
        accentBreak
        narrowText
        breadcrumb={{ home: dict.nav.home, href: base, items: [page.breadcrumb] }}
      />

      <section className="bg-white py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1240px] gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_380px]">
          <div className="min-w-0">
            <Reveal variant="left">
              <Eyebrow>{page.formEyebrow}</Eyebrow>
              <SectionTitle className="mt-2">{page.formTitle}</SectionTitle>
              <p className="mt-3 max-w-[640px] text-[15.5px] leading-relaxed text-ink/75">{page.formText}</p>
            </Reveal>
            <Reveal className="mt-7">
              {/* Shares the quote form's fields and messages; the contact keys replace the subject, message and button texts. */}
              <RequestForm
                variant="contact"
                services={subjects.map(t)}
                timelines={[]}
                budgets={[]}
                mailTo={settings.emails[0]}
                labels={{ ...dict.pages.quote, ...page }}
              />
            </Reveal>
          </div>

          <ContactAside
            info={{
              title: page.infoTitle,
              text: page.infoText,
              phone: page.phoneLabel,
              email: page.emailLabel,
              address: page.addressLabel,
              hours: page.hoursLabel,
            }}
            phones={settings.phones}
            email={settings.emails[0]}
            address={settings.address}
            hours={hours.map(t)}
            meeting={{
              title: page.meetingTitle,
              text: page.meetingText,
              button: page.meetingButton,
              href: `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(page.meetingMsg)}`,
            }}
          />
        </div>
      </section>

      <FindUs
        title={page.findTitle}
        text={page.findText}
        mapQuery={mapQuery}
        mapTitle={page.mapTitle}
        openMap={page.openMap}
        topics={topics.map((x) => ({ icon: x.icon, title: t(x.title), text: t(x.text) }))}
      />

      <TailoredCta
        image={ctaImage}
        title={page.ctaTitle}
        titleAccent={page.ctaAccent}
        text={page.ctaText}
        button={page.ctaButton}
        href={pageHref(base, "quote")}
      />
    </>
  );
}
