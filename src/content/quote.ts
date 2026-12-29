/** Get a Quote page content (Phase 1, same shape the API will later return). Follows mockup 11. */
import type { L } from "@/content/home";

const Q = "/images/quote";

export const hero = {
  image: `${Q}/quote-hero.jpg`,
  /** Phones show this crop (the notebook and mug) behind the hero text. */
  mobileImage: `${Q}/quote-hero-mobile.jpg`,
};

export type WhyIcon = "target" | "zap" | "shield" | "handshake";

export const why: { icon: WhyIcon; title: L; text: L }[] = [
  {
    icon: "target",
    title: { fr: "Solutions sur mesure", en: "Tailored Solutions" },
    text: { fr: "Des propositions conçues pour vos besoins spécifiques.", en: "Proposals designed to meet your specific needs." },
  },
  {
    icon: "zap",
    title: { fr: "Réponse rapide", en: "Fast Response" },
    text: { fr: "Notre équipe répond généralement sous 24 à 48 heures.", en: "Our team usually replies within 24–48 hours." },
  },
  {
    icon: "shield",
    title: { fr: "Transparence & compétitivité", en: "Transparent & Competitive" },
    text: { fr: "Périmètre, calendrier et coûts clairement détaillés.", en: "Clear scope, timeline, and cost breakdown." },
  },
  {
    icon: "handshake",
    title: { fr: "Accompagnement dédié", en: "Dedicated Support" },
    text: { fr: "De la première discussion à la livraison du projet.", en: "From initial discussion to project delivery." },
  },
];

export const timelines: L[] = [
  { fr: "Moins d’un mois", en: "Less than 1 month" },
  { fr: "1 à 3 mois", en: "1–3 months" },
  { fr: "3 à 6 mois", en: "3–6 months" },
  { fr: "Plus de 6 mois", en: "More than 6 months" },
  { fr: "Pas encore défini", en: "Not sure yet" },
];

export const budgets: L[] = [
  { fr: "Moins de 1 000 000 FCFA", en: "Under 1,000,000 FCFA" },
  { fr: "1 000 000 – 5 000 000 FCFA", en: "1,000,000 – 5,000,000 FCFA" },
  { fr: "5 000 000 – 20 000 000 FCFA", en: "5,000,000 – 20,000,000 FCFA" },
  { fr: "Plus de 20 000 000 FCFA", en: "Over 20,000,000 FCFA" },
  { fr: "À discuter", en: "To be discussed" },
];

export type StepIcon = "file" | "search" | "proposal" | "rocket";

export const steps: { icon: StepIcon; title: L; text: L }[] = [
  {
    icon: "file",
    title: { fr: "Envoyez votre demande", en: "Send Your Request" },
    text: { fr: "Partagez les détails et les besoins de votre projet.", en: "Share your project details and requirements." },
  },
  {
    icon: "search",
    title: { fr: "Nous analysons", en: "We Analyse" },
    text: { fr: "Notre équipe étudie vos besoins et le périmètre.", en: "Our team reviews your needs and scope." },
  },
  {
    icon: "proposal",
    title: { fr: "Recevez une proposition", en: "Get a Proposal" },
    text: { fr: "Un devis sur mesure avec des livrables clairs.", en: "Receive a tailored quote with clear deliverables." },
  },
  {
    icon: "rocket",
    title: { fr: "Lancez votre projet", en: "Start Your Project" },
    text: { fr: "Une fois validé, nous nous mettons au travail.", en: "Once approved, we get straight to work." },
  },
];

export const ctaImage = "/images/services/cta-tailored.jpg";
