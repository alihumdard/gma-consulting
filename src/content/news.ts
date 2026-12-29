/** News page content (Phase 1, same shape the API will later return). Articles follow mockup 09 and are placeholders. */
import type { L } from "@/content/home";

const N = "/images/news";

export const hero = {
  image: `${N}/news-hero.jpg`,
  /** Phones show this crop (the newspapers) behind the hero text. */
  mobileImage: `${N}/news-hero-mobile.jpg`,
};

export type NewsCategory = "company" | "events" | "projects" | "insights";

export const newsCategories: { key: NewsCategory; label: L }[] = [
  { key: "company", label: { fr: "Vie de l’entreprise", en: "Company Updates" } },
  { key: "events", label: { fr: "Événements", en: "Events" } },
  { key: "projects", label: { fr: "Actualités projets", en: "Project News" } },
  { key: "insights", label: { fr: "Analyses & articles", en: "Insights & Articles" } },
];

export type Article = { slug: string; category: NewsCategory; date: string; image: string; title: L; excerpt: L };

/** Newest first; the first one is the featured article. Dates are ISO (YYYY-MM-DD). */
export const articles: Article[] = [
  {
    slug: "regional-capacity-building-seminar",
    category: "events",
    date: "2026-12-15",
    image: `${N}/regional-seminar.jpg`,
    title: { fr: "Succès du séminaire régional de renforcement des capacités", en: "Regional Capacity Building Seminar Successfully Held" },
    excerpt: {
      fr: "GMA Consulting a organisé à Niamey un séminaire multi-acteurs pour renforcer les capacités institutionnelles et favoriser la collaboration entre secteurs clés.",
      en: "GMA Consulting organized a multi-stakeholder seminar in Niamey to strengthen institutional capacities and foster collaboration across key sectors.",
    },
  },
  {
    slug: "new-partnership-institutional-support",
    category: "company",
    date: "2026-12-10",
    image: `${N}/partnership.jpg`,
    title: { fr: "Nouveau partenariat pour l’appui institutionnel", en: "New Partnership for Institutional Support" },
    excerpt: {
      fr: "Un partenariat qui renforce notre accompagnement des institutions publiques et privées.",
      en: "A partnership that strengthens our support to public and private institutions.",
    },
  },
  {
    slug: "institutional-support-program-launched",
    category: "projects",
    date: "2026-12-08",
    image: "/images/about/consulting&strategy.png",
    title: { fr: "Lancement d’un programme d’appui institutionnel", en: "Institutional Support Program Launched" },
    excerpt: {
      fr: "Un nouveau programme pour améliorer la performance organisationnelle et la qualité des services.",
      en: "A new program to enhance organizational performance and service delivery.",
    },
  },
  {
    slug: "new-promotional-products-collection",
    category: "company",
    date: "2026-12-05",
    image: `${N}/promo-collection.jpg`,
    title: { fr: "Nouvelle collection de produits promotionnels", en: "New Promotional Products Collection Now Available" },
    excerpt: {
      fr: "Découvrez notre nouvelle gamme d’articles promotionnels personnalisables pour votre organisation.",
      en: "Discover our latest range of customizable promotional items for your organisation.",
    },
  },
  {
    slug: "gma-expands-service-portfolio",
    category: "company",
    date: "2026-12-02",
    image: `${N}/service-portfolio.jpg`,
    title: { fr: "GMA Consulting élargit son offre de services", en: "GMA Consulting Expands Its Service Portfolio" },
    excerpt: {
      fr: "De nouvelles prestations pour accompagner nos clients à chaque étape de leurs projets.",
      en: "New services to support our clients at every stage of their projects.",
    },
  },
  {
    slug: "project-management-training-completed",
    category: "events",
    date: "2026-11-28",
    image: `${N}/training-completed.jpg`,
    title: { fr: "Fin de la formation en gestion de projets", en: "Project Management Training Completed" },
    excerpt: {
      fr: "Une formation pratique pour développer les compétences en gestion de projets des équipes institutionnelles.",
      en: "A practical training program to build project management skills for institutional teams.",
    },
  },
  {
    slug: "keys-to-successful-project-implementation",
    category: "insights",
    date: "2026-11-20",
    image: `${N}/implementation-keys.jpg`,
    title: { fr: "5 clés pour réussir la mise en œuvre d’un projet", en: "5 Keys to Successful Project Implementation" },
    excerpt: {
      fr: "Nos conseils d’experts pour planifier, exécuter et livrer des projets à fort impact.",
      en: "Expert insights on how to plan, execute, and deliver impactful projects.",
    },
  },
  {
    slug: "strategic-planning-workshop",
    category: "events",
    date: "2026-11-12",
    image: `${N}/planning-workshop.jpg`,
    title: { fr: "Atelier de planification stratégique avec des institutions publiques", en: "Strategic Planning Workshop with Public Institutions" },
    excerpt: {
      fr: "Un atelier pour aligner les priorités, les ressources et les indicateurs de résultats.",
      en: "A workshop to align priorities, resources, and performance indicators.",
    },
  },
  {
    slug: "why-branding-matters-for-institutions",
    category: "insights",
    date: "2026-11-05",
    image: "/images/home/news-3.jpg",
    title: { fr: "Pourquoi l’image de marque compte pour les institutions", en: "Why Strong Branding Matters for Institutions" },
    excerpt: {
      fr: "Une identité claire renforce la confiance, la visibilité et l’adhésion de vos publics.",
      en: "A clear identity builds trust, visibility, and support from your audiences.",
    },
  },
];

export const cta = {
  image: "/images/services/cta-tailored.jpg",
  title: { fr: "Restez connecté avec", en: "Stay Connected with" } satisfies L,
  titleAccent: { fr: "GMA Consulting", en: "GMA Consulting" } satisfies L,
  text: {
    fr: "Suivez nos actualités et analyses pour découvrir comment nous créons un impact durable.",
    en: "Follow our news and insights to see how we create lasting impact.",
  } satisfies L,
  button: { fr: "Nous contacter", en: "Get in Touch" } satisfies L,
};
