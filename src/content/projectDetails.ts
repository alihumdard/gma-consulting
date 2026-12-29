/**
 * Project detail pages (Phase 1, same shape the API will later return), keyed by the slugs in content/home.ts.
 * Texts follow mockup 06 and are placeholders until the client sends their real case studies;
 * galleries reuse photos already on the site.
 */
import type { L } from "@/content/home";

export type ProjectDetail = {
  heroText: L;
  gallery: string[];
  client: L;
  duration: L;
  location: L;
  stakeholders: L;
  challenge: L;
  solution: L;
  results: L[];
  testimonial: { quote: L; name: string; role: L; photo: string };
};

const H = "/images/home";
const A = "/images/about";

/** Hero photo shared by every project until each has its own. */
export const detailHero = "/images/projects/detail-hero.jpg";

const niamey: L = { fr: "Niamey, Niger", en: "Niamey, Niger" };

export const projectDetails: Record<string, ProjectDetail> = {
  "institutional-event-support": {
    heroText: {
      fr: "Organisation et coordination d’un événement institutionnel multi-acteurs de haut niveau.",
      en: "Organization and coordination of a high-level, multi-stakeholder institutional event.",
    },
    gallery: [`${H}/project-1.jpg`, `${A}/communication&events.png`, `${H}/project-4.jpg`, `${H}/hero-1.jpg`],
    client: { fr: "Partenaire institutionnel", en: "Institutional Partner" },
    duration: { fr: "3 mois", en: "3 Months" },
    location: niamey,
    stakeholders: { fr: "Gouvernement, ONG, partenaires", en: "Government, NGOs, Partners" },
    challenge: {
      fr: "Le client devait organiser un événement de haut niveau réunissant de nombreux acteurs, avec des délais serrés et des exigences protocolaires strictes.",
      en: "The client needed to organize a high-level event bringing together many stakeholders, with tight deadlines and strict protocol requirements.",
    },
    solution: {
      fr: "GMA Consulting a pris en charge l’organisation de bout en bout : planification, coordination des parties prenantes, logistique, communication et gestion sur site.",
      en: "GMA Consulting managed the end-to-end organization, including planning, stakeholder coordination, logistics, communication, and on-site execution.",
    },
    results: [
      { fr: "Un événement organisé avec succès et dans les délais.", en: "A successfully organized event, delivered on time." },
      { fr: "Une forte participation des acteurs institutionnels clés.", en: "Strong participation from key institutional stakeholders." },
      { fr: "Une couverture médiatique et une visibilité accrues.", en: "Increased media coverage and visibility." },
      { fr: "Des participants satisfaits de l’expérience.", en: "Participants satisfied with their experience." },
    ],
    testimonial: {
      quote: {
        fr: "GMA Consulting a fait preuve d’un grand professionnalisme et d’une excellente coordination. L’événement a été un franc succès.",
        en: "GMA Consulting demonstrated a high level of professionalism and excellent coordination. The event was a great success.",
      },
      name: "Issoufou Mahamadou",
      role: { fr: "Coordinateur de projet", en: "Project Coordinator" },
      photo: `${H}/avatar-1.jpg`,
    },
  },

  "capacity-building-program": {
    heroText: {
      fr: "Un programme de formation sur mesure pour renforcer les compétences des équipes institutionnelles.",
      en: "A tailored training program to strengthen the skills of institutional teams.",
    },
    gallery: [`${H}/project-2.jpg`, `${A}/projectmanagement.png`, `${H}/about-team.jpg`, "/images/news/planning-workshop.jpg"],
    client: { fr: "Institution publique", en: "Public Institution" },
    duration: { fr: "4 mois", en: "4 Months" },
    location: niamey,
    stakeholders: { fr: "Cadres, équipes techniques", en: "Managers, Technical Teams" },
    challenge: {
      fr: "Les équipes du client avaient besoin de renforcer leurs compétences en planification, en suivi et en gestion de projets pour améliorer leur performance.",
      en: "The client’s teams needed stronger skills in planning, monitoring, and project management to improve their performance.",
    },
    solution: {
      fr: "Nous avons conçu un parcours de formation pratique, combinant ateliers, études de cas et accompagnement, adapté au contexte de l’institution.",
      en: "We designed a practical training path combining workshops, case studies, and coaching, tailored to the institution’s context.",
    },
    results: [
      { fr: "Plus de 120 participants formés.", en: "More than 120 participants trained." },
      { fr: "Des outils de travail adoptés par les équipes.", en: "Working tools adopted by the teams." },
      { fr: "Une meilleure planification des activités.", en: "Better planning of activities." },
      { fr: "Un plan de suivi après la formation.", en: "A post-training follow-up plan." },
    ],
    testimonial: {
      quote: {
        fr: "Une formation concrète et bien animée. Nos équipes appliquent déjà les outils au quotidien.",
        en: "Practical, well-run training. Our teams already apply the tools in their daily work.",
      },
      name: "Aïchatou Moussa",
      role: { fr: "Directrice des ressources humaines", en: "Human Resources Director" },
      photo: `${H}/avatar-2.jpg`,
    },
  },

  "corporate-branding-kit": {
    heroText: {
      fr: "Conception et production d’un kit complet d’identité de marque et d’objets promotionnels.",
      en: "Design and production of a complete brand identity kit and promotional merchandise.",
    },
    gallery: [`${H}/project-3.jpg`, `${A}/promotionalproducts.png`, `${H}/product-polo.jpg`, `${H}/product-notebook.jpg`],
    client: { fr: "Entreprise privée", en: "Private Company" },
    duration: { fr: "6 semaines", en: "6 Weeks" },
    location: niamey,
    stakeholders: { fr: "Direction, équipe marketing", en: "Management, Marketing Team" },
    challenge: {
      fr: "Le client souhaitait une image cohérente et professionnelle sur l’ensemble de ses supports et objets, pour ses équipes comme pour ses partenaires.",
      en: "The client wanted a consistent, professional image across all its materials and merchandise, for its teams and partners alike.",
    },
    solution: {
      fr: "Nous avons conçu l’ensemble du kit, sélectionné les produits, validé les marquages et assuré la production et la livraison.",
      en: "We designed the full kit, selected the products, approved the branding, and handled production and delivery.",
    },
    results: [
      { fr: "Une identité de marque cohérente sur tous les supports.", en: "A consistent brand identity across all materials." },
      { fr: "Des produits de qualité livrés à temps.", en: "Quality products delivered on time." },
      { fr: "Une meilleure visibilité lors des événements.", en: "Greater visibility at events." },
      { fr: "Des équipes fières de porter la marque.", en: "Teams proud to wear the brand." },
    ],
    testimonial: {
      quote: {
        fr: "Des produits soignés et une équipe réactive. Notre marque n’a jamais été aussi visible.",
        en: "Carefully made products and a responsive team. Our brand has never been so visible.",
      },
      name: "Ibrahim Sani",
      role: { fr: "Responsable marketing", en: "Marketing Manager" },
      photo: `${H}/avatar-3.jpg`,
    },
  },

  "digital-transformation-initiative": {
    heroText: {
      fr: "Accompagnement de la modernisation digitale d’une organisation, de l’analyse à la mise en œuvre.",
      en: "Supporting an organization’s digital modernization, from analysis to implementation.",
    },
    gallery: [`${A}/consulting&strategy.png`, `${H}/news-3.jpg`, `${H}/project-4.jpg`, `${H}/about-team.jpg`],
    client: { fr: "Organisation partenaire", en: "Partner Organization" },
    duration: { fr: "5 mois", en: "5 Months" },
    location: niamey,
    stakeholders: { fr: "Direction, services techniques", en: "Management, Technical Services" },
    challenge: {
      fr: "Des processus manuels et dispersés ralentissaient le travail et rendaient le suivi difficile.",
      en: "Manual, scattered processes slowed work down and made monitoring difficult.",
    },
    solution: {
      fr: "Nous avons analysé les processus, proposé des solutions digitales adaptées et accompagné leur mise en œuvre et la formation des utilisateurs.",
      en: "We analyzed the processes, proposed suitable digital solutions, and supported their rollout and user training.",
    },
    results: [
      { fr: "Des processus clés digitalisés.", en: "Key processes digitized." },
      { fr: "Un gain de temps pour les équipes.", en: "Time saved for the teams." },
      { fr: "Un meilleur suivi des activités.", en: "Better monitoring of activities." },
      { fr: "Des utilisateurs formés et autonomes.", en: "Trained, self-sufficient users." },
    ],
    testimonial: {
      quote: {
        fr: "Une démarche claire et pragmatique qui a vraiment simplifié notre façon de travailler.",
        en: "A clear, pragmatic approach that has truly simplified the way we work.",
      },
      name: "Mariama Hassane",
      role: { fr: "Secrétaire générale", en: "Secretary General" },
      photo: `${H}/avatar-4.jpg`,
    },
  },

  "strategic-partnership-development": {
    heroText: {
      fr: "Développement de partenariats stratégiques pour renforcer l’impact et mobiliser des ressources.",
      en: "Developing strategic partnerships to strengthen impact and mobilize resources.",
    },
    gallery: [`${H}/news-2.jpg`, `${H}/project-4.jpg`, "/images/news/partnership.jpg", `${H}/hero-3.jpg`],
    client: { fr: "Organisation non gouvernementale", en: "Non-Governmental Organization" },
    duration: { fr: "6 mois", en: "6 Months" },
    location: { fr: "Niger et région", en: "Niger and the region" },
    stakeholders: { fr: "Bailleurs, ONG, institutions", en: "Donors, NGOs, Institutions" },
    challenge: {
      fr: "Le client devait diversifier ses partenaires et ses sources de financement pour étendre ses programmes.",
      en: "The client needed to diversify its partners and funding sources to expand its programs.",
    },
    solution: {
      fr: "Nous avons cartographié les partenaires potentiels, préparé les dossiers et facilité les rencontres et les négociations.",
      en: "We mapped potential partners, prepared the proposals, and facilitated meetings and negotiations.",
    },
    results: [
      { fr: "De nouveaux partenariats signés.", en: "New partnerships signed." },
      { fr: "Des ressources mobilisées pour les programmes.", en: "Resources mobilized for programs." },
      { fr: "Un réseau institutionnel élargi.", en: "A wider institutional network." },
      { fr: "Une stratégie de partenariat durable.", en: "A lasting partnership strategy." },
    ],
    testimonial: {
      quote: {
        fr: "Leur connaissance du terrain et des acteurs a fait toute la différence dans nos démarches.",
        en: "Their knowledge of the field and the stakeholders made all the difference in our efforts.",
      },
      name: "Abdoulaye Garba",
      role: { fr: "Directeur exécutif", en: "Executive Director" },
      photo: `${H}/avatar-5.jpg`,
    },
  },

  "project-management-training": {
    heroText: {
      fr: "Une formation pratique aux outils et méthodes modernes de gestion de projets.",
      en: "Practical training on modern project management tools and methods.",
    },
    gallery: [`${A}/projectmanagement.png`, `${H}/project-2.jpg`, `${H}/about-team.jpg`, `${A}/consulting&strategy.png`],
    client: { fr: "Équipes opérationnelles", en: "Operational Teams" },
    duration: { fr: "2 mois", en: "2 Months" },
    location: niamey,
    stakeholders: { fr: "Chefs de projet, équipes terrain", en: "Project Managers, Field Teams" },
    challenge: {
      fr: "Les équipes géraient leurs projets sans méthode commune, ce qui entraînait des retards et des difficultés de suivi.",
      en: "Teams ran their projects without a shared method, causing delays and monitoring difficulties.",
    },
    solution: {
      fr: "Nous avons animé une formation pratique sur la planification, le suivi et le reporting, avec des outils simples et des exercices réels.",
      en: "We delivered hands-on training on planning, monitoring, and reporting, with simple tools and real-life exercises.",
    },
    results: [
      { fr: "Une méthode de gestion commune adoptée.", en: "A shared management method adopted." },
      { fr: "Des plannings plus réalistes.", en: "More realistic schedules." },
      { fr: "Des rapports clairs et réguliers.", en: "Clear, regular reports." },
      { fr: "Des équipes plus autonomes.", en: "More self-sufficient teams." },
    ],
    testimonial: {
      quote: {
        fr: "Une formation très utile et directement applicable. Nos projets sont aujourd’hui mieux suivis.",
        en: "Very useful, directly applicable training. Our projects are better monitored today.",
      },
      name: "Fatouma Issa",
      role: { fr: "Cheffe de projet", en: "Project Manager" },
      photo: `${H}/avatar-2.jpg`,
    },
  },
};
