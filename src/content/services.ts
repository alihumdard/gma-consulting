/** Services page content (Phase 1, same shape the API will later return). The service list itself lives in content/home.ts. */
import type { IconName, L } from "@/content/home";

const IMG = "/images/about";

export const hero = {
  image: `${IMG}/serviceshero-bg.png`,
};

/** Card photo for each service, keyed by its slug in content/home.ts. */
export const serviceImages: Record<string, string> = {
  "consulting-strategy": `${IMG}/consulting&strategy.png`,
  "project-management": `${IMG}/projectmanagement.png`,
  "communication-events": `${IMG}/communication&events.png`,
  "promotional-products": `${IMG}/promotionalproducts.png`,
};

export const intro = {
  eyebrow: { fr: "Ce que nous offrons", en: "What we offer" } satisfies L,
  title: { fr: "Nos domaines d’expertise", en: "Our Areas of Expertise" } satisfies L,
  text: {
    fr: "Nous proposons une gamme de services de conseil et d’accompagnement conçus pour renforcer les organisations, gérer efficacement les projets et accroître leur visibilité et leur impact.",
    en: "We provide a range of consulting and support services designed to strengthen organizations, manage projects effectively, and enhance their visibility and impact.",
  } satisfies L,
};

export const process = {
  eyebrow: { fr: "Notre méthode de travail", en: "Our working process" } satisfies L,
  title: { fr: "Une approche structurée pour des résultats réussis", en: "A Structured Approach for Successful Results" } satisfies L,
  cta: { fr: "Parlons de votre projet", en: "Discuss your project" } satisfies L,
  steps: [
    {
      icon: "clipboard",
      title: { fr: "Comprendre", en: "Understand" },
      text: { fr: "Nous analysons vos besoins et vos objectifs.", en: "We analyze your needs and objectives." },
    },
    {
      icon: "lightbulb",
      title: { fr: "Concevoir", en: "Design" },
      text: { fr: "Nous élaborons une solution adaptée et pratique.", en: "We develop a tailored and practical solution." },
    },
    {
      icon: "settings",
      title: { fr: "Mettre en œuvre", en: "Implement" },
      text: { fr: "Nous concrétisons le plan avec notre équipe d’experts.", en: "We put the plan into action with our expert team." },
    },
    {
      icon: "chart",
      title: { fr: "Générer l’impact", en: "Deliver Impact" },
      text: { fr: "Nous mesurons les résultats et assurons une valeur durable.", en: "We measure results and ensure lasting value." },
    },
  ] satisfies { icon: IconName; title: L; text: L }[],
};

export const cta = {
  image: `${IMG}/needatailoredsolutionbg.png`,
  title: { fr: "Besoin d’une solution", en: "Need a" } satisfies L,
  titleAccent: { fr: "sur mesure ?", en: "Tailored Solution?" } satisfies L,
  text: {
    fr: "Contactez notre équipe pour discuter de votre projet et découvrir comment nous pouvons soutenir vos objectifs.",
    en: "Get in touch with our team to discuss your project and explore how we can support your goals.",
  } satisfies L,
};
