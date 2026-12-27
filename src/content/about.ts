/** About page content (Phase 1, same shape the API will later return). */
import type { IconName, L } from "@/content/home";

const IMG = "/images/about";

export const hero = {
  image: `${IMG}/about-hero-bg.png`,
};

export const whoWeAre = {
  image: `${IMG}/whowearegmaconsulting.png`,
  eyebrow: { fr: "Qui sommes-nous", en: "Who we are" } satisfies L,
  title: { fr: "GMA Consulting", en: "GMA Consulting" } satisfies L,
  paragraphs: [
    {
      fr: "GMA Consulting est un cabinet de conseil basé au Niger, spécialisé dans l’appui organisationnel, la gestion de projets, la communication et les solutions promotionnelles.",
      en: "GMA Consulting is a consulting firm based in Niger, specializing in organizational support, project management, communication, and promotional solutions.",
    },
    {
      fr: "Nous travaillons aux côtés d’organisations publiques et privées, d’institutions et de partenaires de développement pour concevoir des solutions pratiques, livrer des projets de qualité et créer un impact durable dans la région.",
      en: "We work alongside public and private organizations, institutions, and development partners to design practical solutions, deliver high-quality projects, and create lasting impact in the region.",
    },
  ] satisfies L[],
};

export const values: { icon: IconName; title: L; text: L }[] = [
  {
    icon: "eye",
    title: { fr: "Notre vision", en: "Our Vision" },
    text: {
      fr: "Créer une valeur durable pour nos clients et nos communautés.",
      en: "Create lasting value for our clients and communities.",
    },
  },
  {
    icon: "target",
    title: { fr: "Notre mission", en: "Our Mission" },
    text: {
      fr: "Transformer les idées en projets concrets et à fort impact.",
      en: "Turn ideas into concrete and high-impact projects.",
    },
  },
  {
    icon: "gem",
    title: { fr: "Notre valeur ajoutée", en: "Our Added Value" },
    text: {
      fr: "Un partenaire local avec une perspective régionale.",
      en: "A local partner with a regional perspective.",
    },
  },
];

export const strengths = {
  eyebrow: { fr: "Nos atouts", en: "Our Strengths" } satisfies L,
  title: { fr: "Pourquoi choisir GMA Consulting ?", en: "Why Choose GMA Consulting?" } satisfies L,
  text: {
    fr: "Nous combinons expertise, connaissance locale et une approche axée sur les résultats pour livrer des solutions adaptées aux besoins spécifiques de nos clients.",
    en: "We combine expertise, local knowledge, and a results-driven approach to deliver tailored solutions that meet our clients’ specific needs.",
  } satisfies L,
  cta: { fr: "Travailler avec nous", en: "Work with Us" } satisfies L,
  points: [
    {
      icon: "award",
      title: { fr: "Expertise reconnue", en: "Proven Expertise" },
      text: { fr: "Une équipe pluridisciplinaire avec une solide expérience.", en: "A multidisciplinary team with solid experience." },
    },
    {
      icon: "users",
      title: { fr: "Approche centrée client", en: "Client-Centered Approach" },
      text: { fr: "Des solutions adaptées à vos objectifs et à votre contexte.", en: "Solutions tailored to your objectives and context." },
    },
    {
      icon: "layers",
      title: { fr: "Accompagnement de bout en bout", en: "End-to-End Support" },
      text: { fr: "De la planification à la mise en œuvre et à l’évaluation.", en: "From planning to implementation and evaluation." },
    },
    {
      icon: "handshake",
      title: { fr: "Partenariats solides", en: "Strong Partnerships" },
      text: { fr: "Un réseau de confiance au niveau national et régional.", en: "A trusted network at national and regional levels." },
    },
  ] satisfies { icon: IconName; title: L; text: L }[],
};

export const impact = {
  image: `${IMG}/innumbersoursection.png`,
  eyebrowTop: { fr: "Notre impact", en: "Our Impact" } satisfies L,
  eyebrowAccent: { fr: "en chiffres", en: "in Numbers" } satisfies L,
  stats: [
    { icon: "briefcase", value: "50+", label: { fr: "Projets livrés", en: "Projects Delivered" } },
    { icon: "users", value: "30+", label: { fr: "Organisations partenaires", en: "Partner Organizations" } },
    { icon: "calendar", value: "10+", label: { fr: "Années d’expérience", en: "Years of Experience" } },
    { icon: "mapPin", value: null, label: { fr: "Présence régionale", en: "Regional Presence" } },
  ] satisfies { icon: IconName; value: string | null; label: L }[],
};

export const ctaBand = {
  image: `${IMG}/letsbuildimpacttogether.png`,
  title: { fr: "Construisons l’impact", en: "Let’s Build Impact" } satisfies L,
  titleAccent: { fr: "ensemble", en: "Together" } satisfies L,
  text: {
    fr: "Contactez-nous pour discuter de votre projet et découvrir comment GMA Consulting peut soutenir vos objectifs.",
    en: "Contact us to discuss your project and discover how GMA Consulting can support your goals.",
  } satisfies L,
};
