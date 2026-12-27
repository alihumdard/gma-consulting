/** Projects page content (Phase 1, same shape the API will later return). The project list itself lives in content/home.ts. */
import type { IconName, L } from "@/content/home";

export const hero = {
  image: "/images/about/about-hero-bg.png",
};

export const portfolio = {
  eyebrow: { fr: "Notre portfolio", en: "Our portfolio" } satisfies L,
  title: { fr: "Des projets qui créent un", en: "Projects That Create" } satisfies L,
  titleAccent: { fr: "impact réel", en: "Real Impact" } satisfies L,
  text: {
    fr: "Du conseil stratégique au renforcement des capacités, des grands événements à l’identité de marque, nos projets démontrent notre capacité à livrer des solutions pratiques, durables et à forte valeur ajoutée.",
    en: "From strategic consulting and capacity building to large-scale events and corporate branding, our projects demonstrate our ability to deliver practical, sustainable, and high-value solutions.",
  } satisfies L,
  viewProject: { fr: "Voir le projet", en: "View Project" } satisfies L,
};

/** Figures kept in line with the About page ("Our impact in numbers"). */
export const stats: { icon: IconName; value: string; label: L }[] = [
  { icon: "users", value: "50+", label: { fr: "Projets livrés", en: "Projects Delivered" } },
  { icon: "handshake", value: "30+", label: { fr: "Organisations partenaires", en: "Partner Organizations" } },
  { icon: "chart", value: "95%", label: { fr: "Clients satisfaits", en: "Client Satisfaction" } },
  { icon: "award", value: "10+", label: { fr: "Années d’expérience", en: "Years of Experience" } },
];
