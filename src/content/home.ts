/**
 * Sample Home page content (Phase 1). It has the same shape the Laravel API
 * will return (GET /api/v1/home), so the page can switch to the API later
 * without changing its components. Text is stored in both languages.
 */
import type { Locale } from "@/lib/i18n";

export type L = { fr: string; en: string };
export const tr = (value: L, lang: Locale) => value[lang] ?? value.fr;

const IMG = "/images/home";

export type IconName =
  | "handshake"
  | "target"
  | "users"
  | "gift"
  | "eye"
  | "flag"
  | "gem"
  | "award"
  | "briefcase"
  | "calendar"
  | "mapPin"
  | "clipboard"
  | "lightbulb"
  | "settings"
  | "search"
  | "badgeCheck"
  | "trendingUp"
  | "package"
  | "mic"
  | "palette"
  | "compass"
  | "graduationCap"
  | "chart"
  | "layers"
  | "megaphone"
  | "shirt"
  | "coffee"
  | "shoppingBag"
  | "usb"
  | "fileText"
  | "sliders"
  | "truck"
  | "shieldCheck"
  | "trophy";

export const heroSlides = [
  {
    image: `${IMG}/hero-1.jpg`,
    // Brand tagline: kept in French in both languages, as in the mockup.
    titleTop: { fr: "Créons", en: "Créons" },
    titleAccent: { fr: "l’étincelle", en: "l’étincelle" },
    text: {
      fr: "Un partenaire de conseil qui transforme les idées en projets concrets, crée de l’impact et accompagne votre croissance au Niger et dans la région.",
      en: "A consulting partner that turns ideas into concrete projects, creates impact and supports your growth in Niger and across the region.",
    },
  },
  {
    image: `${IMG}/hero-2.jpg`,
    titleTop: { fr: "Des idées", en: "Ideas into" },
    titleAccent: { fr: "en actions", en: "action" },
    text: {
      fr: "De la planification à la livraison, nous pilotons vos projets avec méthode pour transformer chaque idée en résultat concret et mesurable.",
      en: "From planning to delivery, we manage your projects with method to turn every idea into a concrete, measurable result.",
    },
  },
  {
    image: `${IMG}/hero-3.jpg`,
    titleTop: { fr: "Une vision", en: "A strategic" },
    titleAccent: { fr: "stratégique", en: "vision" },
    text: {
      fr: "Un partenaire local avec une perspective régionale, pour définir vos priorités et prendre les bonnes décisions au bon moment.",
      en: "A local partner with a regional perspective, helping you set priorities and make the right decisions at the right time.",
    },
  },
];

export const features: { icon: IconName; title: L; text: L }[] = [
  {
    icon: "handshake",
    title: { fr: "Expertise & Conseils", en: "Expertise & Advice" },
    text: { fr: "Des solutions pratiques et adaptées", en: "Practical and tailored solutions" },
  },
  {
    icon: "target",
    title: { fr: "Gestion de Projets", en: "Project Management" },
    text: { fr: "De la planification à la réussite", en: "From planning to successful delivery" },
  },
  {
    icon: "users",
    title: { fr: "Communication & Événements", en: "Communication & Events" },
    text: { fr: "Des événements percutants et bien orchestrés", en: "Impactful and well-orchestrated events" },
  },
  {
    icon: "gift",
    title: { fr: "Produits Promotionnels", en: "Promotional Products" },
    text: { fr: "Des produits personnalisés pour votre marque", en: "Custom products for your brand" },
  },
];

export const about = {
  buildingImage: `${IMG}/about-building.jpg`,
  teamImage: `${IMG}/about-team.jpg`,
  text: {
    fr: "GMA Consulting est un cabinet de conseil basé au Niger, qui accompagne les organisations en expertise, gestion de projets, communication et solutions promotionnelles.",
    en: "GMA Consulting is a consulting firm based in Niger, supporting organizations with expertise, project management, communication and promotional solutions.",
  },
  points: [
    {
      icon: "eye" as IconName,
      title: { fr: "Notre vision", en: "Our Vision" },
      text: { fr: "Créer une valeur durable pour nos clients et les communautés.", en: "Create lasting value for our clients and communities." },
    },
    {
      icon: "flag" as IconName,
      title: { fr: "Notre mission", en: "Our Mission" },
      text: { fr: "Transformer les idées en projets concrets et à fort impact.", en: "Turn ideas into concrete and high-impact projects." },
    },
    {
      icon: "gem" as IconName,
      title: { fr: "Notre valeur ajoutée", en: "Our Added Value" },
      text: { fr: "Un partenaire local avec une vision régionale.", en: "A local partner with a regional perspective." },
    },
  ],
};

export const services: { slug: string; icon: IconName; title: L; text: L }[] = [
  {
    slug: "consulting-strategy",
    icon: "chart",
    title: { fr: "Conseil & Stratégie", en: "Consulting & Strategy" },
    text: { fr: "Un accompagnement pour définir, structurer et atteindre vos objectifs.", en: "Support in defining, structuring and achieving your objectives." },
  },
  {
    slug: "project-management",
    icon: "layers",
    title: { fr: "Gestion de Projets", en: "Project Management" },
    text: { fr: "Un suivi de bout en bout de vos projets, de la conception à la livraison.", en: "End-to-end support for your projects, from design to delivery." },
  },
  {
    slug: "communication-events",
    icon: "megaphone",
    title: { fr: "Communication & Événements", en: "Communication & Events" },
    text: { fr: "Des solutions créatives et professionnelles pour vos événements institutionnels et d’entreprise.", en: "Creative and professional solutions for your institutional and corporate events." },
  },
  {
    slug: "promotional-products",
    icon: "gift",
    title: { fr: "Produits Promotionnels", en: "Promotional Products" },
    text: { fr: "Un large choix de produits personnalisables pour valoriser votre marque.", en: "A wide range of customizable products to enhance your brand." },
  },
];

export type ProjectCategory = "consulting" | "events" | "training" | "products";

/** Filter tabs, in mockup order (home section and Projects page). */
export const projectCategories: { key: ProjectCategory; label: L; icon: IconName }[] = [
  { key: "consulting", label: { fr: "Conseil", en: "Consulting" }, icon: "layers" },
  { key: "events", label: { fr: "Événements", en: "Events" }, icon: "calendar" },
  { key: "training", label: { fr: "Formation", en: "Training" }, icon: "graduationCap" },
  { key: "products", label: { fr: "Produits promotionnels", en: "Promotional Products" }, icon: "gift" },
];

export const categoryLabels: Record<ProjectCategory, L> = {
  consulting: { fr: "Conseil", en: "Consulting" },
  events: { fr: "Événements", en: "Events" },
  training: { fr: "Formation", en: "Training" },
  products: { fr: "Produits promotionnels", en: "Promotional Products" },
};

export const projects: { slug: string; category: ProjectCategory; image: string; title: L; text: L }[] = [
  {
    slug: "institutional-event-support",
    category: "events",
    image: `${IMG}/project-1.jpg`,
    title: { fr: "Appui à un événement institutionnel", en: "Institutional Event Support" },
    text: {
      fr: "Organisation et coordination de bout en bout d’un événement institutionnel de haut niveau : logistique, communication et expérience des participants.",
      en: "End-to-end organization and coordination of a high-level institutional event, ensuring seamless logistics, communication, and participant experience.",
    },
  },
  {
    slug: "capacity-building-program",
    category: "training",
    image: `${IMG}/project-2.jpg`,
    title: { fr: "Programme de renforcement des capacités", en: "Capacity Building Program" },
    text: {
      fr: "Conception et animation d’un programme de formation sur mesure pour renforcer les compétences et la performance des équipes.",
      en: "Design and delivery of a tailored training program to strengthen the skills and performance of organizational teams.",
    },
  },
  {
    slug: "corporate-branding-kit",
    category: "products",
    image: `${IMG}/project-3.jpg`,
    title: { fr: "Kit d’identité d’entreprise", en: "Corporate Branding Kit" },
    text: {
      fr: "Conception et production d’un kit complet d’identité d’entreprise, avec objets et supports promotionnels personnalisés.",
      en: "Design and production of a complete corporate branding package, including branded merchandise and promotional materials.",
    },
  },
  {
    slug: "digital-transformation-initiative",
    category: "consulting",
    image: "/images/about/consulting&strategy.png",
    title: { fr: "Initiative de transformation digitale", en: "Digital Transformation Initiative" },
    text: {
      fr: "Accompagnement de la modernisation digitale d’une organisation : analyse des processus, conception de solutions et appui à la mise en œuvre.",
      en: "Supported the digital modernization of an organization through process analysis, solution design, and implementation guidance.",
    },
  },
  {
    slug: "strategic-partnership-development",
    category: "consulting",
    image: `${IMG}/news-2.jpg`,
    title: { fr: "Développement de partenariats stratégiques", en: "Strategic Partnership Development" },
    text: {
      fr: "Développement de partenariats stratégiques pour renforcer l’impact institutionnel et la mobilisation des ressources.",
      en: "Facilitated the development of strategic partnerships to enhance institutional impact and resource mobilization.",
    },
  },
  {
    slug: "project-management-training",
    category: "training",
    image: "/images/about/projectmanagement.png",
    title: { fr: "Formation en gestion de projets", en: "Project Management Training" },
    text: {
      fr: "Une formation pratique aux outils et méthodes modernes de gestion de projets pour les équipes opérationnelles.",
      en: "A practical training program on modern project management tools and methodologies for operational teams.",
    },
  },
];

export const products: { image: string; name: L }[] = [
  { image: `${IMG}/product-cap.jpg`, name: { fr: "Casquettes", en: "Caps" } },
  { image: `${IMG}/product-mug.jpg`, name: { fr: "Mugs", en: "Mugs" } },
  { image: `${IMG}/product-notebook.jpg`, name: { fr: "Carnets & stylos", en: "Notebooks & pens" } },
  { image: `${IMG}/product-polo.jpg`, name: { fr: "Polos", en: "Polo shirts" } },
  { image: `${IMG}/product-tote.jpg`, name: { fr: "Sacs", en: "Tote bags" } },
];

export const news: { slug: string; date: string; image: string; title: L }[] = [
  {
    slug: "regional-capacity-building-seminar",
    date: "2026-12-15",
    image: `${IMG}/news-1.jpg`,
    title: {
      fr: "GMA Consulting organise un séminaire régional de renforcement des capacités",
      en: "GMA Consulting Hosts a Regional Capacity Building Seminar",
    },
  },
  {
    slug: "new-partnership-institutional-support",
    date: "2026-12-08",
    image: `${IMG}/news-2.jpg`,
    title: {
      fr: "Nouveau partenariat pour renforcer la communication institutionnelle",
      en: "New Partnership to Boost Institutional Communication",
    },
  },
  {
    slug: "keys-to-successful-project-implementation",
    date: "2026-11-28",
    image: `${IMG}/news-3.jpg`,
    title: {
      fr: "Innovation et impact : notre approche de la conduite de projets",
      en: "Innovation and Impact: Our Approach to Project Delivery",
    },
  },
];

export const testimonials: { quote: L; name: string; role: L; photo: string }[] = [
  {
    quote: {
      fr: "GMA Consulting a fait preuve d’un grand professionnalisme et d’une compréhension claire de nos besoins. Un partenaire fiable et engagé.",
      en: "GMA Consulting demonstrated a high level of professionalism and a clear understanding of our needs. A reliable and committed partner.",
    },
    name: "Mr. Issoufou Mahamadou",
    role: { fr: "Coordinateur de projet", en: "Project Coordinator" },
    photo: `${IMG}/avatar-1.jpg`,
  },
  {
    quote: {
      fr: "Une organisation impeccable de notre séminaire, du premier échange jusqu’au bilan final. Nous recommandons vivement.",
      en: "Flawless organization of our seminar, from the first meeting to the final report. We highly recommend them.",
    },
    name: "Mme Aïchatou Garba",
    role: { fr: "Responsable communication", en: "Communication Manager" },
    photo: `${IMG}/avatar-2.jpg`,
  },
  {
    quote: {
      fr: "Des produits promotionnels de grande qualité, livrés dans les délais. Notre image de marque en sort renforcée.",
      en: "High-quality promotional products, delivered on time. Our brand image is stronger for it.",
    },
    name: "M. Ibrahim Diallo",
    role: { fr: "Directeur administratif", en: "Administrative Director" },
    photo: `${IMG}/avatar-3.jpg`,
  },
  {
    quote: {
      fr: "Leur accompagnement stratégique nous a permis de structurer notre programme et d’atteindre nos objectifs plus rapidement.",
      en: "Their strategic support helped us structure our programme and reach our objectives faster.",
    },
    name: "Mme Fatouma Souley",
    role: { fr: "Chargée de programme", en: "Programme Officer" },
    photo: `${IMG}/avatar-4.jpg`,
  },
  {
    quote: {
      fr: "Une équipe réactive et créative qui a su donner de la visibilité à notre événement institutionnel. Un vrai partenaire.",
      en: "A responsive, creative team that gave our institutional event real visibility. A true partner.",
    },
    name: "M. Abdoulaye Moussa",
    role: { fr: "Directeur des opérations", en: "Operations Director" },
    photo: `${IMG}/avatar-5.jpg`,
  },
];

// Placeholder logos until the client sends the partner logo files.
export const clientLogos = [
  "PNUD",
  "UNICEF",
  "USAID",
  "Banque mondiale",
  "Union européenne",
  "Coopération allemande",
].map((name, i) => ({ name, logo: `${IMG}/logo-${i + 1}.png` }));
