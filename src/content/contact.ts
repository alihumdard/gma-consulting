/** Contact page content (Phase 1, same shape the API will later return). Follows mockup 12. */
import type { L } from "@/content/home";

const C = "/images/contact";

export const hero = {
  image: `${C}/contact-hero.jpg`,
  /** Phones show this crop (the GMA sign) behind the hero text. */
  mobileImage: `${C}/contact-hero-mobile.jpg`,
};

export const subjects: L[] = [
  { fr: "Demande générale", en: "General inquiry" },
  { fr: "Demande de projet", en: "Project inquiry" },
  { fr: "Partenariat", en: "Partnership" },
  { fr: "Produits promotionnels", en: "Promotional products" },
  { fr: "Assistance client", en: "Client support" },
  { fr: "Autre", en: "Other" },
];

/** Placeholder from the mockup: confirm the real opening hours with the client. */
export const hours: L[] = [
  { fr: "Lun – Ven : 8 h 00 – 17 h 00", en: "Mon – Fri: 8:00 AM – 5:00 PM" },
  { fr: "(Sam – Dim : fermé)", en: "(Sat – Sun: Closed)" },
];

/**
 * Google Maps search shown in the embed (no API key needed). Searching "Quartier RYAD" pins a shop of that name, so the
 * map shows Niamey until the client gives the office's exact location (address or coordinates).
 */
export const mapQuery = "Niamey, Niger";

export type TopicIcon = "handshake" | "message" | "headset" | "users";

export const topics: { icon: TopicIcon; title: L; text: L }[] = [
  {
    icon: "handshake",
    title: { fr: "Partenariats", en: "Partnerships" },
    text: { fr: "Explorons ensemble les possibilités de collaboration.", en: "Let’s explore opportunities to collaborate." },
  },
  {
    icon: "message",
    title: { fr: "Demandes de projet", en: "Project Inquiries" },
    text: { fr: "Discutez de vos besoins avec nos experts.", en: "Discuss your project requirements with our experts." },
  },
  {
    icon: "headset",
    title: { fr: "Assistance client", en: "Client Support" },
    text: { fr: "Aide et suivi de vos projets en cours.", en: "Get assistance and updates on your projects." },
  },
  {
    icon: "users",
    title: { fr: "Questions générales", en: "General Questions" },
    text: { fr: "Une question\u00a0? Nous sommes là pour vous aider.", en: "Have a question? We’re here to help." },
  },
];

export const ctaImage = "/images/services/cta-tailored.jpg";
