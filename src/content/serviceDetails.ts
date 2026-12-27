/**
 * Service detail pages (Phase 1, same shape the API will later return), keyed by the slugs in content/home.ts.
 * Project Management follows mockup 04 and has its own photos; the other services reuse their card photo
 * and the Services hero until the client sends dedicated images.
 */
import type { IconName, L } from "@/content/home";
import { hero as servicesHero, serviceImages } from "@/content/services";

type Item = { icon: IconName; title: L };
type Point = { title: L; text: L };
type Step = { icon: IconName; title: L; text: L };

export type ServiceDetail = {
  heroImage: string;
  introImage: string;
  heroTitle: L;
  heroAccent: L;
  heroText: L;
  introTitle: L;
  introText: L;
  highlights: Item[];
  coverTitle: L;
  coverText: L;
  coverIcon: IconName;
  coverItems: Point[];
  processTitle: L;
  steps: Step[];
  results: Item[];
  ctaTitle: L;
  ctaAccent: L;
  ctaText: L;
};

const S = "/images/services";

export const serviceDetails: Record<string, ServiceDetail> = {
  "project-management": {
    heroImage: `${S}/project-management-hero.jpg`,
    introImage: `${S}/project-management-team.jpg`,
    heroTitle: { fr: "Gestion de", en: "Project" },
    heroAccent: { fr: "Projets", en: "Management" },
    heroText: {
      fr: "Un accompagnement de bout en bout pour transformer vos idées en résultats concrets et durables.",
      en: "End-to-end project support to turn your ideas into tangible and lasting results.",
    },
    introTitle: { fr: "Une approche structurée pour réussir vos projets", en: "A Structured Approach to Project Success" },
    introText: {
      fr: "Nous offrons un accompagnement complet en gestion de projets, de la planification et la coordination jusqu’à la mise en œuvre et l’évaluation, pour une exécution efficace, des résultats de qualité et un impact durable.",
      en: "We provide comprehensive project management support, from planning and coordination to implementation and evaluation, ensuring efficient delivery, quality results, and lasting impact.",
    },
    highlights: [
      { icon: "calendar", title: { fr: "Planification & coordination", en: "Planning & Coordination" } },
      { icon: "users", title: { fr: "Gestion des ressources", en: "Resource Management" } },
      { icon: "chart", title: { fr: "Suivi de l’avancement", en: "Progress Monitoring" } },
      { icon: "badgeCheck", title: { fr: "Qualité & impact", en: "Quality & Impact" } },
    ],
    coverTitle: { fr: "Nos services de gestion de projets", en: "Our Project Management Services" },
    coverText: {
      fr: "Un ensemble complet de services adaptés aux besoins et aux objectifs de votre projet.",
      en: "A complete set of services tailored to your project needs and objectives.",
    },
    coverIcon: "target",
    coverItems: [
      {
        title: { fr: "Planification de projet", en: "Project Planning" },
        text: { fr: "Définir les objectifs, le périmètre, le calendrier et les livrables clés.", en: "Define objectives, scope, timeline, and key deliverables." },
      },
      {
        title: { fr: "Appui à la mise en œuvre", en: "Implementation Support" },
        text: { fr: "Coordonner les activités, les parties prenantes et les ressources.", en: "Coordinate activities, stakeholders, and resources." },
      },
      {
        title: { fr: "Suivi & évaluation", en: "Monitoring & Evaluation" },
        text: { fr: "Suivre l’avancement, mesurer les résultats et garantir la qualité.", en: "Track progress, measure results, and ensure quality." },
      },
      {
        title: { fr: "Rapports & documentation", en: "Reporting & Documentation" },
        text: { fr: "Fournir des rapports clairs, structurés et exploitables.", en: "Provide clear, structured, and actionable reports." },
      },
    ],
    processTitle: { fr: "De la planification à l’impact", en: "From Planning to Impact" },
    steps: [
      { icon: "clipboard", title: { fr: "Planifier", en: "Plan" }, text: { fr: "Comprendre les objectifs et définir une feuille de route claire.", en: "Understand goals and design a clear roadmap." } },
      { icon: "settings", title: { fr: "Exécuter", en: "Execute" }, text: { fr: "Coordonner et mettre en œuvre les activités du projet.", en: "Coordinate and implement project activities." } },
      { icon: "search", title: { fr: "Suivre", en: "Monitor" }, text: { fr: "Suivre l’avancement et garantir la qualité.", en: "Track progress and ensure quality." } },
      { icon: "target", title: { fr: "Livrer", en: "Deliver" }, text: { fr: "Atteindre les résultats et créer un impact durable.", en: "Achieve results and create lasting impact." } },
    ],
    results: [
      { icon: "trendingUp", title: { fr: "Une exécution efficace des projets", en: "Efficient Project Delivery" } },
      { icon: "handshake", title: { fr: "Une meilleure utilisation des ressources", en: "Better Resource Use" } },
      { icon: "users", title: { fr: "Un impact mesurable et durable", en: "Measurable & Lasting Impact" } },
    ],
    ctaTitle: { fr: "Prêt à lancer", en: "Ready to Start" },
    ctaAccent: { fr: "votre projet ?", en: "Your Project?" },
    ctaText: {
      fr: "Discutons de votre projet et de la manière dont nous pouvons vous aider à le mener à bien.",
      en: "Let’s discuss your project and how we can help you manage it successfully.",
    },
  },

  "consulting-strategy": {
    heroImage: servicesHero.image,
    introImage: serviceImages["consulting-strategy"],
    heroTitle: { fr: "Conseil &", en: "Consulting &" },
    heroAccent: { fr: "Stratégie", en: "Strategy" },
    heroText: {
      fr: "Un accompagnement sur mesure pour définir, structurer et atteindre vos objectifs.",
      en: "Tailored support to define, structure, and achieve your objectives.",
    },
    introTitle: { fr: "Des décisions éclairées pour une croissance durable", en: "Informed Decisions for Sustainable Growth" },
    introText: {
      fr: "Nous aidons les organisations publiques et privées à clarifier leur vision, analyser leur environnement et bâtir des stratégies réalistes, avec des plans d’action concrets et mesurables.",
      en: "We help public and private organizations clarify their vision, analyze their environment, and build realistic strategies with concrete, measurable action plans.",
    },
    highlights: [
      { icon: "search", title: { fr: "Diagnostic & analyse", en: "Diagnosis & Analysis" } },
      { icon: "compass", title: { fr: "Vision & orientation", en: "Vision & Direction" } },
      { icon: "layers", title: { fr: "Appui organisationnel", en: "Organizational Support" } },
      { icon: "chart", title: { fr: "Pilotage de la performance", en: "Performance Management" } },
    ],
    coverTitle: { fr: "Nos services de conseil", en: "Our Consulting Services" },
    coverText: {
      fr: "Des solutions pratiques pour renforcer votre organisation et guider vos choix.",
      en: "Practical solutions to strengthen your organization and guide your choices.",
    },
    coverIcon: "compass",
    coverItems: [
      {
        title: { fr: "Diagnostic organisationnel", en: "Organizational Diagnosis" },
        text: { fr: "Évaluer vos forces, vos faiblesses et vos priorités.", en: "Assess your strengths, weaknesses, and priorities." },
      },
      {
        title: { fr: "Planification stratégique", en: "Strategic Planning" },
        text: { fr: "Définir une vision, des objectifs et une feuille de route claire.", en: "Define a vision, objectives, and a clear roadmap." },
      },
      {
        title: { fr: "Études & analyses", en: "Studies & Analysis" },
        text: { fr: "Études de faisabilité, de marché et analyses de contexte.", en: "Feasibility and market studies and context analysis." },
      },
      {
        title: { fr: "Renforcement des capacités", en: "Capacity Building" },
        text: { fr: "Former et outiller vos équipes pour durer.", en: "Train and equip your teams for the long term." },
      },
    ],
    processTitle: { fr: "Du diagnostic au résultat", en: "From Diagnosis to Results" },
    steps: [
      { icon: "search", title: { fr: "Analyser", en: "Analyze" }, text: { fr: "Comprendre votre contexte et vos enjeux.", en: "Understand your context and challenges." } },
      { icon: "lightbulb", title: { fr: "Recommander", en: "Recommend" }, text: { fr: "Proposer des options claires et réalistes.", en: "Propose clear and realistic options." } },
      { icon: "clipboard", title: { fr: "Planifier", en: "Plan" }, text: { fr: "Traduire la stratégie en plan d’action.", en: "Turn the strategy into an action plan." } },
      { icon: "trendingUp", title: { fr: "Accompagner", en: "Support" }, text: { fr: "Suivre la mise en œuvre et ajuster.", en: "Follow implementation and adjust." } },
    ],
    results: [
      { icon: "compass", title: { fr: "Une vision claire et partagée", en: "A Clear, Shared Vision" } },
      { icon: "target", title: { fr: "Des priorités bien définies", en: "Well-Defined Priorities" } },
      { icon: "trendingUp", title: { fr: "Une performance renforcée", en: "Stronger Performance" } },
    ],
    ctaTitle: { fr: "Besoin d’un regard", en: "Need an" },
    ctaAccent: { fr: "stratégique ?", en: "Expert Perspective?" },
    ctaText: {
      fr: "Parlons de vos objectifs et construisons ensemble la bonne stratégie.",
      en: "Let’s talk about your goals and build the right strategy together.",
    },
  },

  "communication-events": {
    heroImage: servicesHero.image,
    introImage: serviceImages["communication-events"],
    heroTitle: { fr: "Communication &", en: "Communication &" },
    heroAccent: { fr: "Événements", en: "Events" },
    heroText: {
      fr: "Des solutions créatives et professionnelles pour faire rayonner votre organisation.",
      en: "Creative and professional solutions to make your organization shine.",
    },
    introTitle: { fr: "Des messages forts, des événements marquants", en: "Strong Messages, Memorable Events" },
    introText: {
      fr: "De la stratégie de communication à l’organisation complète de vos événements institutionnels et d’entreprise, nous concevons des actions qui renforcent votre image et engagent vos publics.",
      en: "From communication strategy to the full organization of your institutional and corporate events, we design actions that strengthen your image and engage your audiences.",
    },
    highlights: [
      { icon: "megaphone", title: { fr: "Stratégie de communication", en: "Communication Strategy" } },
      { icon: "palette", title: { fr: "Création & design", en: "Creative & Design" } },
      { icon: "mic", title: { fr: "Organisation d’événements", en: "Event Organization" } },
      { icon: "users", title: { fr: "Relations publiques", en: "Public Relations" } },
    ],
    coverTitle: { fr: "Nos services de communication", en: "Our Communication Services" },
    coverText: {
      fr: "Tout ce qu’il faut pour communiquer clairement et réussir vos événements.",
      en: "Everything you need to communicate clearly and run successful events.",
    },
    coverIcon: "megaphone",
    coverItems: [
      {
        title: { fr: "Plans de communication", en: "Communication Plans" },
        text: { fr: "Définir les messages, les cibles et les canaux adaptés.", en: "Define the right messages, audiences, and channels." },
      },
      {
        title: { fr: "Identité visuelle & supports", en: "Visual Identity & Materials" },
        text: { fr: "Logos, chartes, brochures, kakemonos et contenus digitaux.", en: "Logos, brand guides, brochures, roll-ups, and digital content." },
      },
      {
        title: { fr: "Événements & cérémonies", en: "Events & Ceremonies" },
        text: { fr: "Conférences, ateliers, lancements et cérémonies officielles.", en: "Conferences, workshops, launches, and official ceremonies." },
      },
      {
        title: { fr: "Couverture médiatique", en: "Media Coverage" },
        text: { fr: "Relations presse, photo, vidéo et réseaux sociaux.", en: "Press relations, photo, video, and social media." },
      },
    ],
    processTitle: { fr: "De l’idée à l’événement", en: "From Idea to Event" },
    steps: [
      { icon: "lightbulb", title: { fr: "Concevoir", en: "Design" }, text: { fr: "Définir le concept et les messages clés.", en: "Define the concept and key messages." } },
      { icon: "palette", title: { fr: "Créer", en: "Create" }, text: { fr: "Produire les visuels et les supports.", en: "Produce the visuals and materials." } },
      { icon: "mic", title: { fr: "Organiser", en: "Organize" }, text: { fr: "Gérer la logistique et le jour J.", en: "Handle the logistics and the big day." } },
      { icon: "chart", title: { fr: "Évaluer", en: "Evaluate" }, text: { fr: "Mesurer la portée et les retombées.", en: "Measure reach and results." } },
    ],
    results: [
      { icon: "eye", title: { fr: "Une visibilité accrue", en: "Greater Visibility" } },
      { icon: "badgeCheck", title: { fr: "Une image professionnelle", en: "A Professional Image" } },
      { icon: "users", title: { fr: "Des publics engagés", en: "Engaged Audiences" } },
    ],
    ctaTitle: { fr: "Un événement", en: "Planning an" },
    ctaAccent: { fr: "en préparation ?", en: "Event?" },
    ctaText: {
      fr: "Parlez-nous de votre projet de communication ou d’événement, nous nous occupons du reste.",
      en: "Tell us about your communication or event project, and we’ll take care of the rest.",
    },
  },

  "promotional-products": {
    heroImage: servicesHero.image,
    introImage: serviceImages["promotional-products"],
    heroTitle: { fr: "Produits", en: "Promotional" },
    heroAccent: { fr: "Promotionnels", en: "Products" },
    heroText: {
      fr: "Des objets personnalisés de qualité pour valoriser votre marque au quotidien.",
      en: "Quality custom products that keep your brand in view every day.",
    },
    introTitle: { fr: "Votre marque, entre les mains de vos publics", en: "Your Brand in Your Audience’s Hands" },
    introText: {
      fr: "Textiles, goodies, papeterie et coffrets : nous sélectionnons et personnalisons des produits utiles et durables, livrés dans les délais pour vos événements, vos équipes et vos partenaires.",
      en: "Apparel, giveaways, stationery, and gift sets: we select and customize useful, durable products, delivered on time for your events, teams, and partners.",
    },
    highlights: [
      { icon: "gift", title: { fr: "Large choix de produits", en: "Wide Product Range" } },
      { icon: "palette", title: { fr: "Personnalisation", en: "Customization" } },
      { icon: "badgeCheck", title: { fr: "Qualité contrôlée", en: "Quality Control" } },
      { icon: "package", title: { fr: "Livraison dans les délais", en: "On-Time Delivery" } },
    ],
    coverTitle: { fr: "Nos produits promotionnels", en: "Our Promotional Products" },
    coverText: {
      fr: "Des produits pensés pour votre image et adaptés à votre budget.",
      en: "Products designed for your image and suited to your budget.",
    },
    coverIcon: "gift",
    coverItems: [
      {
        title: { fr: "Textiles personnalisés", en: "Custom Apparel" },
        text: { fr: "T-shirts, polos, casquettes et tenues d’équipe.", en: "T-shirts, polos, caps, and team wear." },
      },
      {
        title: { fr: "Goodies & accessoires", en: "Giveaways & Accessories" },
        text: { fr: "Mugs, stylos, sacs, clés USB et badges.", en: "Mugs, pens, bags, USB drives, and badges." },
      },
      {
        title: { fr: "Papeterie de marque", en: "Branded Stationery" },
        text: { fr: "Carnets, chemises, cartes de visite et kits événement.", en: "Notebooks, folders, business cards, and event kits." },
      },
      {
        title: { fr: "Coffrets cadeaux", en: "Gift Sets" },
        text: { fr: "Coffrets sur mesure pour partenaires et clients.", en: "Tailored gift sets for partners and clients." },
      },
    ],
    processTitle: { fr: "De la commande à la livraison", en: "From Order to Delivery" },
    steps: [
      { icon: "clipboard", title: { fr: "Choisir", en: "Choose" }, text: { fr: "Définir les produits, quantités et budget.", en: "Pick products, quantities, and budget." } },
      { icon: "palette", title: { fr: "Personnaliser", en: "Customize" }, text: { fr: "Préparer et valider le marquage.", en: "Prepare and approve the branding." } },
      { icon: "settings", title: { fr: "Produire", en: "Produce" }, text: { fr: "Fabriquer avec un contrôle qualité.", en: "Manufacture with quality control." } },
      { icon: "package", title: { fr: "Livrer", en: "Deliver" }, text: { fr: "Livrer à temps, prêt à distribuer.", en: "Deliver on time, ready to hand out." } },
    ],
    results: [
      { icon: "eye", title: { fr: "Une marque plus visible", en: "A More Visible Brand" } },
      { icon: "badgeCheck", title: { fr: "Des produits de qualité", en: "Quality Products" } },
      { icon: "package", title: { fr: "Des délais respectés", en: "Deadlines Met" } },
    ],
    ctaTitle: { fr: "Besoin de produits", en: "Need Branded" },
    ctaAccent: { fr: "à votre image ?", en: "Products?" },
    ctaText: {
      fr: "Envoyez-nous votre besoin et recevez une proposition adaptée à votre budget.",
      en: "Send us your needs and get a proposal that fits your budget.",
    },
  },
};
