/** Team page content (Phase 1, same shape the API will later return). Names, roles and photos follow mockup 08 and are placeholders. */
import type { IconName, L } from "@/content/home";

const T = "/images/team";

export const hero = {
  image: `${T}/team-hero.jpg`,
  /** Phones show this crop (the joined hands) under the hero text. */
  mobileImage: `${T}/team-hero-mobile.jpg`,
};

export const intro = {
  eyebrow: { fr: "Nos collaborateurs", en: "Our people" } satisfies L,
  title: { fr: "Une équipe d’experts", en: "A Team of Experts" } satisfies L,
  text: {
    fr: "Chez GMA Consulting, notre équipe réunit des expertises variées, de la créativité et un engagement commun envers l’excellence.",
    en: "At GMA Consulting, our team brings together diverse expertise, creativity, and a shared commitment to excellence.",
  } satisfies L,
  cta: { fr: "Rejoindre l’équipe", en: "Join Our Team" } satisfies L,
};

export type Member = { name: string; role: L; photo: string };

export const members: Member[] = [
  { name: "Sumayya Nawaz", role: { fr: "PDG & fondatrice", en: "CEO & Founder" }, photo: `${T}/sumayya-nawaz.png` },
  { name: "Ahmed Khan", role: { fr: "Chef de projet", en: "Project Manager" }, photo: `${T}/ahmed-khan.png` },
  { name: "Ayesha Malik", role: { fr: "Responsable marketing", en: "Marketing Lead" }, photo: `${T}/ayesha-malik.png` },
  { name: "Usman Raza", role: { fr: "Responsable technique", en: "Technical Lead" }, photo: `${T}/usman-raza.png` },
  { name: "Bilal Ahmed", role: { fr: "Développeur full stack", en: "Full Stack Developer" }, photo: `${T}/bilal-ahmed.png` },
  { name: "Fatima Noor", role: { fr: "RH & opérations", en: "HR & Operations" }, photo: `${T}/fatima-noor.png` },
  { name: "Danish Iqbal", role: { fr: "Développement commercial", en: "Business Development" }, photo: `${T}/danish-iqbal.png` },
  { name: "Mariam Shah", role: { fr: "Stratège de contenu", en: "Content Strategist" }, photo: `${T}/mariam-shah.png` },
];

export const leadership = {
  eyebrow: { fr: "Direction", en: "Leadership" } satisfies L,
  title: { fr: "Notre", en: "Our" } satisfies L,
  titleAccent: { fr: "direction", en: "Leadership" } satisfies L,
  text: {
    fr: "Guidée par l’expérience et portée par l’innovation, notre direction veille à ce que GMA Consulting offre des résultats exceptionnels.",
    en: "Guided by experience and driven by innovation, our leadership team ensures GMA Consulting delivers exceptional results.",
  } satisfies L,
  cta: { fr: "Rencontrer la direction", en: "Meet the Leadership Team" } satisfies L,
  leader: {
    name: "Imran Ahmad",
    role: { fr: "Directeur général", en: "Managing Director" } satisfies L,
    photo: `${T}/imran-ahmad.jpg`,
    quote: {
      fr: "Notre mission est d’accompagner les entreprises grâce à des solutions innovantes et de bâtir des partenariats durables.",
      en: "Our mission is to empower businesses through innovative solutions and build long-term partnerships.",
    } satisfies L,
  },
};

export const values = {
  eyebrow: { fr: "Nos valeurs", en: "Our values" } satisfies L,
  title: { fr: "Ce qui nous anime", en: "What Drives Us" } satisfies L,
  items: [
    { icon: "handshake", title: { fr: "Collaboration", en: "Collaboration" }, text: { fr: "Ensemble, nous allons plus loin.", en: "Together, we achieve more." } },
    { icon: "lightbulb", title: { fr: "Innovation", en: "Innovation" }, text: { fr: "Nous adoptons les idées nouvelles.", en: "We embrace new ideas." } },
    { icon: "shieldCheck", title: { fr: "Intégrité", en: "Integrity" }, text: { fr: "Nous faisons ce qui est juste.", en: "We do what’s right." } },
    { icon: "trophy", title: { fr: "Excellence", en: "Excellence" }, text: { fr: "Nous visons toujours le meilleur.", en: "We strive for the best." } },
  ] satisfies { icon: IconName; title: L; text: L }[],
};

export const cta = {
  image: `${T}/team-cta.jpg`,
  title: { fr: "Construisons ensemble quelque chose de", en: "Let’s Build Something" } satisfies L,
  titleAccent: { fr: "grand", en: "Great" } satisfies L,
  titleEnd: { fr: "", en: "Together" } satisfies L,
  text: {
    fr: "Collaborez avec notre équipe d’experts et donnez vie à votre vision.",
    en: "Partner with our expert team and turn your vision into reality.",
  } satisfies L,
};
