/**
 * Privacy Policy content (Phase 1, same shape the API will later return). Follows mockup 13.
 * The wording is the mockup's general template: have the client (or their legal adviser) review it before launch.
 */
import type { L } from "@/content/home";

const P = "/images/privacy";

export const hero = {
  image: `${P}/privacy-hero.jpg`,
  /** Phones show this crop (the padlock and shield) behind the hero text. */
  mobileImage: `${P}/privacy-hero-mobile.jpg`,
};

export type SectionIcon = "users" | "settings" | "shield" | "share" | "cookie" | "refresh" | "user" | "file";

export const sections: { icon: SectionIcon; title: L; text: L }[] = [
  {
    icon: "users",
    title: { fr: "Informations que nous collectons", en: "Information We Collect" },
    text: {
      fr: "Nous pouvons collecter des informations personnelles telles que votre nom, votre adresse e-mail, votre numéro de téléphone, le nom de votre organisation et les besoins de votre projet lorsque vous nous contactez, demandez un devis ou utilisez nos services.",
      en: "We may collect personal information such as your name, email address, phone number, organization details, and project requirements when you contact us, request a quote, or use our services.",
    },
  },
  {
    icon: "settings",
    title: { fr: "Utilisation de vos informations", en: "How We Use Your Information" },
    text: {
      fr: "Nous utilisons vos informations pour répondre à vos demandes, fournir nos services, gérer les projets, améliorer notre site et vous informer de nos offres.",
      en: "We use your information to respond to your inquiries, provide our services, manage projects, improve our website, and share relevant updates about our offerings.",
    },
  },
  {
    icon: "shield",
    title: { fr: "Protection et sécurité des données", en: "Data Protection and Security" },
    text: {
      fr: "Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, perte ou utilisation abusive.",
      en: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, loss, or misuse.",
    },
  },
  {
    icon: "share",
    title: { fr: "Partage des informations", en: "Information Sharing" },
    text: {
      fr: "Nous ne vendons ni ne louons vos données personnelles. Nous pouvons les partager avec des partenaires ou prestataires de confiance uniquement lorsque cela est nécessaire à nos services, dans le cadre d’accords de confidentialité.",
      en: "We do not sell or rent your personal data. We may share your information with trusted partners or service providers only when necessary to deliver our services, and under confidentiality agreements.",
    },
  },
  {
    icon: "cookie",
    title: { fr: "Cookies et suivi", en: "Cookies and Tracking" },
    text: {
      fr: "Notre site peut utiliser des cookies pour améliorer votre navigation, analyser la fréquentation et améliorer nos services. Vous pouvez gérer vos préférences de cookies dans les paramètres de votre navigateur.",
      en: "Our website may use cookies to enhance your browsing experience, analyze site usage, and improve our services. You can manage your cookie preferences through your browser settings.",
    },
  },
  {
    icon: "refresh",
    title: { fr: "Conservation des données", en: "Data Retention" },
    text: {
      fr: "Nous conservons vos données personnelles uniquement pendant la durée nécessaire aux finalités décrites dans cette politique, ou exigée par les lois et règlements applicables.",
      en: "We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by applicable laws and regulations.",
    },
  },
  {
    icon: "user",
    title: { fr: "Vos droits", en: "Your Rights" },
    text: {
      fr: "Vous avez le droit d’accéder à vos données, de les mettre à jour, de les corriger ou d’en demander la suppression. Vous pouvez également retirer votre consentement à tout moment en nous contactant.",
      en: "You have the right to access, update, correct, or request the deletion of your personal information. You may also withdraw your consent at any time by contacting us.",
    },
  },
  {
    icon: "file",
    title: { fr: "Modifications de cette politique", en: "Changes to This Policy" },
    text: {
      fr: "Nous pouvons mettre à jour cette politique de temps à autre. Toute modification sera publiée sur cette page avec une nouvelle date d’entrée en vigueur. Nous vous invitons à la consulter régulièrement.",
      en: "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date. We encourage you to review it periodically.",
    },
  },
];

export const glance: L[] = [
  { fr: "Nous ne collectons que les informations nécessaires.", en: "We collect only necessary information." },
  { fr: "Vos données servent à fournir et améliorer nos services.", en: "Your data is used to provide and improve our services." },
  { fr: "Nous ne vendons pas vos données personnelles.", en: "We do not sell your personal information." },
  { fr: "Des mesures de sécurité protègent vos données.", en: "We use security measures to keep your data safe." },
  { fr: "Vous pouvez demander l’accès, la modification ou la suppression de vos données.", en: "You can request access, updates, or deletion of your data." },
];

/** ISO dates (from the mockup): set the real ones when the client approves the text. */
export const policy = { effective: "2026-12-20", updated: "2026-12-20", version: "v1.0" };

export const ctaImage = "/images/services/cta-tailored.jpg";
