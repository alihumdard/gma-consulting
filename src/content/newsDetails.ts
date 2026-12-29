/** News detail content (Phase 1, same shape the API will later return). Follows mockup 10; texts are placeholders. */
import type { L } from "@/content/home";

export type NewsDetail = {
  /** Opening paragraph under the main photo. */
  intro: L;
  highlights: L[];
  outcome: L;
  quote: { text: L; name: string; role: L };
  /** Three photos shown under the article. */
  gallery: string[];
};

const H = "/images/home";
const A = "/images/about";
const N = "/images/news";

const director = { name: "Imran Ahmad", role: { fr: "Directeur général, GMA Consulting", en: "Managing Director, GMA Consulting" } };

export const newsDetails: Record<string, NewsDetail> = {
  "regional-capacity-building-seminar": {
    intro: {
      fr: "GMA Consulting a organisé avec succès un séminaire régional de renforcement des capacités à Niamey, réunissant des représentants d’institutions publiques, d’ONG et de partenaires au développement. Le séminaire visait à renforcer les capacités institutionnelles, partager les bonnes pratiques et identifier des approches collaboratives face aux principaux défis de développement.",
      en: "GMA Consulting successfully organized a regional capacity building seminar in Niamey, bringing together representatives from government institutions, NGOs, and development partners. The seminar aimed to enhance institutional capacity, share best practices, and identify collaborative approaches to address key development challenges.",
    },
    highlights: [
      { fr: "Participation de plus de 50 acteurs institutionnels.", en: "Participation from over 50 institutional stakeholders." },
      { fr: "Sessions d’experts sur le développement organisationnel et la gestion de projets.", en: "Expert sessions on organizational development and project management." },
      { fr: "Échanges interactifs et partage de connaissances.", en: "Interactive discussions and knowledge sharing." },
      { fr: "Recommandations concrètes pour une collaboration future.", en: "Actionable recommendations for future collaboration." },
    ],
    outcome: {
      fr: "Le séminaire s’est conclu par un engagement commun à renforcer la performance institutionnelle, améliorer la coordination et mener des initiatives conjointes pour un impact durable dans la région.",
      en: "The seminar concluded with a shared commitment to strengthen institutional performance, enhance coordination, and pursue joint initiatives for sustainable impact in the region.",
    },
    quote: {
      text: {
        fr: "Une plateforme précieuse d’échange, d’apprentissage et de partenariats renforcés dans la région.",
        en: "A valuable platform for exchange, learning, and building stronger partnerships in the region.",
      },
      ...director,
    },
    gallery: [`${H}/project-1.jpg`, `${A}/consulting&strategy.png`, `${H}/about-team.jpg`],
  },
  "new-partnership-institutional-support": {
    intro: {
      fr: "GMA Consulting a signé un nouvel accord de partenariat pour renforcer l’appui aux institutions publiques et privées. Ce partenariat combine notre expertise en conseil et en gestion de projets avec les ressources de notre partenaire pour accompagner les organisations dans leur transformation.",
      en: "GMA Consulting has signed a new partnership agreement to strengthen its support to public and private institutions. The partnership combines our consulting and project management expertise with our partner’s resources to help organizations through their transformation.",
    },
    highlights: [
      { fr: "Un cadre de collaboration sur trois ans.", en: "A three-year collaboration framework." },
      { fr: "Des diagnostics organisationnels conjoints.", en: "Joint organizational assessments." },
      { fr: "Des programmes de formation pour les équipes institutionnelles.", en: "Training programs for institutional teams." },
      { fr: "Un suivi régulier des résultats et de l’impact.", en: "Regular monitoring of results and impact." },
    ],
    outcome: {
      fr: "Les premières missions démarreront au premier trimestre, avec un accent sur la gouvernance, la planification et la qualité des services.",
      en: "The first assignments will start in the first quarter, with a focus on governance, planning, and service quality.",
    },
    quote: {
      text: { fr: "Ensemble, nous pouvons accompagner plus d’institutions vers des résultats durables.", en: "Together, we can help more institutions achieve lasting results." },
      ...director,
    },
    gallery: [`${H}/news-2.jpg`, `${N}/partnership.jpg`, `${H}/news-1.jpg`],
  },
  "institutional-support-program-launched": {
    intro: {
      fr: "GMA Consulting lance un programme d’appui institutionnel destiné à améliorer la performance organisationnelle et la qualité des services. Le programme accompagne les institutions de l’analyse de leurs besoins jusqu’à la mise en œuvre des améliorations.",
      en: "GMA Consulting has launched an institutional support program to enhance organizational performance and service delivery. The program supports institutions from the assessment of their needs through to the implementation of improvements.",
    },
    highlights: [
      { fr: "Diagnostic des processus et de l’organisation.", en: "Assessment of processes and organization." },
      { fr: "Plans d’action adaptés à chaque institution.", en: "Action plans tailored to each institution." },
      { fr: "Coaching des équipes de direction.", en: "Coaching for management teams." },
      { fr: "Indicateurs de suivi de la performance.", en: "Performance monitoring indicators." },
    ],
    outcome: {
      fr: "Les institutions participantes disposeront d’outils concrets pour mesurer et améliorer durablement leurs services.",
      en: "Participating institutions will have practical tools to measure and lastingly improve their services.",
    },
    quote: {
      text: { fr: "Des institutions solides sont la base d’un développement durable.", en: "Strong institutions are the foundation of sustainable development." },
      ...director,
    },
    gallery: [`${A}/consulting&strategy.png`, `${A}/projectmanagement.png`, `${H}/project-4.jpg`],
  },
  "new-promotional-products-collection": {
    intro: {
      fr: "Notre nouvelle collection de produits promotionnels est disponible : casquettes, mugs, carnets, sacs et coffrets cadeaux, tous personnalisables aux couleurs de votre organisation.",
      en: "Our new collection of promotional products is now available: caps, mugs, notebooks, bags, and gift sets, all customizable with your organization’s branding.",
    },
    highlights: [
      { fr: "Des articles de qualité, sélectionnés avec soin.", en: "Quality items, carefully selected." },
      { fr: "Personnalisation par impression, broderie ou gravure.", en: "Customization by printing, embroidery, or engraving." },
      { fr: "Des quantités adaptées à chaque événement.", en: "Quantities suited to every event." },
      { fr: "Une livraison dans les délais convenus.", en: "Delivery within the agreed timeframe." },
    ],
    outcome: {
      fr: "Contactez-nous pour recevoir le catalogue complet et un devis adapté à vos besoins.",
      en: "Contact us to receive the full catalogue and a quote tailored to your needs.",
    },
    quote: {
      text: { fr: "Un bon objet promotionnel porte votre message longtemps après l’événement.", en: "A good promotional item carries your message long after the event." },
      ...director,
    },
    gallery: [`${H}/project-3.jpg`, `${A}/promotionalproducts.png`, `${N}/promo-collection.jpg`],
  },
  "gma-expands-service-portfolio": {
    intro: {
      fr: "GMA Consulting élargit son offre pour accompagner ses clients à chaque étape de leurs projets, de la stratégie à la communication, en passant par la mise en œuvre et le suivi.",
      en: "GMA Consulting is expanding its offer to support clients at every stage of their projects, from strategy to communication, through implementation and monitoring.",
    },
    highlights: [
      { fr: "Un accompagnement en suivi-évaluation.", en: "Monitoring and evaluation support." },
      { fr: "Des services de communication institutionnelle.", en: "Institutional communication services." },
      { fr: "L’organisation d’événements clés en main.", en: "Turnkey event organization." },
      { fr: "Un interlocuteur unique pour chaque client.", en: "A single point of contact for every client." },
    ],
    outcome: {
      fr: "Nos clients bénéficient désormais d’un accompagnement complet, plus simple à coordonner et plus efficace.",
      en: "Our clients now benefit from end-to-end support that is easier to coordinate and more effective.",
    },
    quote: {
      text: { fr: "Notre objectif : un partenaire unique pour tous vos projets.", en: "Our goal: one partner for all your projects." },
      ...director,
    },
    gallery: [`${N}/service-portfolio.jpg`, `${A}/communication&events.png`, `${H}/about-building.jpg`],
  },
  "project-management-training-completed": {
    intro: {
      fr: "GMA Consulting a achevé une formation pratique en gestion de projets pour des équipes institutionnelles. Les participants ont travaillé sur des cas réels, de la planification au suivi des résultats.",
      en: "GMA Consulting has completed a practical project management training for institutional teams. Participants worked on real cases, from planning to results monitoring.",
    },
    highlights: [
      { fr: "Plus de 30 participants formés.", en: "More than 30 participants trained." },
      { fr: "Des outils de planification et de suivi.", en: "Planning and monitoring tools." },
      { fr: "Des exercices sur des projets réels.", en: "Exercises on real projects." },
      { fr: "Une attestation remise à chaque participant.", en: "A certificate for every participant." },
    ],
    outcome: {
      fr: "Les équipes formées appliquent déjà ces méthodes dans leurs projets en cours.",
      en: "The trained teams are already applying these methods to their ongoing projects.",
    },
    quote: {
      text: { fr: "Former les équipes, c’est investir dans la réussite des projets.", en: "Training teams is an investment in project success." },
      ...director,
    },
    gallery: [`${N}/training-completed.jpg`, `${A}/projectmanagement.png`, `${H}/project-2.jpg`],
  },
  "keys-to-successful-project-implementation": {
    intro: {
      fr: "Réussir un projet ne se limite pas à un bon plan. Voici les clés que nous appliquons avec nos clients pour planifier, exécuter et livrer des projets à fort impact.",
      en: "Successful projects take more than a good plan. Here are the keys we apply with our clients to plan, execute, and deliver impactful projects.",
    },
    highlights: [
      { fr: "Des objectifs clairs et mesurables.", en: "Clear, measurable objectives." },
      { fr: "L’implication des parties prenantes dès le départ.", en: "Stakeholder involvement from the start." },
      { fr: "Une planification réaliste des ressources.", en: "Realistic resource planning." },
      { fr: "Un suivi régulier et des ajustements rapides.", en: "Regular monitoring and quick adjustments." },
    ],
    outcome: {
      fr: "En appliquant ces principes, les équipes livrent plus vite, avec moins de risques et de meilleurs résultats.",
      en: "By applying these principles, teams deliver faster, with fewer risks and better results.",
    },
    quote: {
      text: { fr: "Un projet réussi commence par des objectifs partagés par tous.", en: "A successful project starts with objectives everyone shares." },
      ...director,
    },
    gallery: [`${N}/implementation-keys.jpg`, `${A}/consulting&strategy.png`, `${A}/projectmanagement.png`],
  },
  "strategic-planning-workshop": {
    intro: {
      fr: "GMA Consulting a animé un atelier de planification stratégique avec des institutions publiques afin d’aligner les priorités, les ressources et les indicateurs de résultats.",
      en: "GMA Consulting facilitated a strategic planning workshop with public institutions to align priorities, resources, and performance indicators.",
    },
    highlights: [
      { fr: "Analyse partagée du contexte et des enjeux.", en: "Shared analysis of context and challenges." },
      { fr: "Définition des priorités stratégiques.", en: "Definition of strategic priorities." },
      { fr: "Élaboration d’un cadre de résultats.", en: "Development of a results framework." },
      { fr: "Feuille de route pour la mise en œuvre.", en: "Implementation roadmap." },
    ],
    outcome: {
      fr: "Chaque institution est repartie avec une feuille de route claire et des indicateurs pour suivre ses progrès.",
      en: "Each institution left with a clear roadmap and indicators to track its progress.",
    },
    quote: {
      text: { fr: "Une stratégie partagée est une stratégie qui se réalise.", en: "A shared strategy is a strategy that gets delivered." },
      ...director,
    },
    gallery: [`${N}/planning-workshop.jpg`, `${H}/news-1.jpg`, `${A}/whowearegmaconsulting.png`],
  },
  "why-branding-matters-for-institutions": {
    intro: {
      fr: "Une identité visuelle claire et cohérente aide les institutions à gagner la confiance de leurs publics, à être reconnues et à mieux faire passer leurs messages.",
      en: "A clear, consistent visual identity helps institutions earn the trust of their audiences, be recognized, and get their messages across.",
    },
    highlights: [
      { fr: "Une image professionnelle et crédible.", en: "A professional, credible image." },
      { fr: "Une meilleure visibilité auprès des partenaires.", en: "Better visibility with partners." },
      { fr: "Des messages cohérents sur tous les supports.", en: "Consistent messages across all media." },
      { fr: "Une adhésion plus forte des équipes.", en: "Stronger buy-in from teams." },
    ],
    outcome: {
      fr: "Investir dans son image de marque, c’est investir dans la confiance et l’impact de son institution.",
      en: "Investing in your brand is investing in your institution’s trust and impact.",
    },
    quote: {
      text: { fr: "Votre image parle pour vous avant même votre premier mot.", en: "Your brand speaks for you before you say a word." },
      ...director,
    },
    gallery: [`${H}/news-3.jpg`, `${A}/promotionalproducts.png`, `${A}/communication&events.png`],
  },
};
