/** Promotional Products page content (Phase 1, same shape the API will later return). Texts follow mockup 07. */
import type { IconName, L } from "@/content/home";

const P = "/images/products";

export const hero = {
  image: `${P}/products-hero.jpg`,
  /** Phones show this crop (the four products) under the hero text. */
  mobileImage: `${P}/products-hero-mobile.jpg`,
};

export const intro = {
  eyebrow: { fr: "Nos produits", en: "Our products" } satisfies L,
  title: { fr: "Un large choix d’articles personnalisés", en: "A Wide Range of Branded Items" } satisfies L,
  text: {
    fr: "Des cadeaux d’entreprise aux supports d’événements, nous proposons une sélection variée de produits promotionnels personnalisables, conçus pour renforcer votre marque et laisser une impression durable.",
    en: "From corporate gifts to event materials, we offer a diverse selection of customizable promotional products designed to strengthen your brand and leave a lasting impression.",
  } satisfies L,
};

/** Product families shown as cards; each photo is a cut-out PNG on a soft beige panel. */
export const categories: { icon: IconName; image: string; title: L; text: L }[] = [
  {
    icon: "shirt",
    image: `${P}/cap.png`,
    title: { fr: "Textile & accessoires", en: "Apparel & Accessories" },
    text: { fr: "Casquettes, t-shirts, vestes et plus encore.", en: "Caps, T-shirts, jackets, and more." },
  },
  {
    icon: "coffee",
    image: `${P}/mug.png`,
    title: { fr: "Bureau & cadeaux d’entreprise", en: "Office & Corporate Gifts" },
    text: { fr: "Mugs, carnets, stylos et accessoires de bureau.", en: "Mugs, notebooks, pens, and desk items." },
  },
  {
    icon: "shoppingBag",
    image: `${P}/tote.png`,
    title: { fr: "Sacs & bagagerie", en: "Bags & Carriers" },
    text: { fr: "Tote bags, sacs à dos et sacs d’événement.", en: "Tote bags, backpacks, and event bags." },
  },
  {
    icon: "usb",
    image: `${P}/usb.png`,
    title: { fr: "Accessoires high-tech", en: "Tech Accessories" },
    text: { fr: "Clés USB, batteries externes et plus encore.", en: "USB drives, power banks, and more." },
  },
  {
    icon: "gift",
    image: `${P}/gift-box.png`,
    title: { fr: "Cadeaux d’événement", en: "Event & Branded Gifts" },
    text: {
      fr: "Articles personnalisés pour conférences, séminaires et événements spéciaux.",
      en: "Customized items for conferences, seminars, and special events.",
    },
  },
  {
    icon: "fileText",
    image: `${P}/notebook.png`,
    title: { fr: "Papeterie & imprimés", en: "Stationery & Print Materials" },
    text: {
      fr: "Carnets, stylos, chemises et documents à vos couleurs.",
      en: "Notebooks, pens, folders, and branded documents.",
    },
  },
];

export const why = {
  title: { fr: "Pourquoi choisir nos produits promotionnels\u00a0?", en: "Why Choose Our Promotional Products?" } satisfies L,
  items: [
    { icon: "award", title: { fr: "Qualité & durabilité", en: "High-Quality & Durable" } },
    { icon: "sliders", title: { fr: "Entièrement personnalisables", en: "Fully Customizable" } },
    { icon: "package", title: { fr: "Large gamme de produits", en: "Wide Product Range" } },
    { icon: "truck", title: { fr: "Livraison fiable", en: "Reliable Delivery" } },
  ] satisfies { icon: IconName; title: L }[],
};

export const branding = {
  image: `${P}/branding-set.jpg`,
  eyebrow: { fr: "Solutions de marque", en: "Branding solutions" } satisfies L,
  title: { fr: "Renforcez votre marque avec GMA Consulting", en: "Strengthen Your Brand with GMA Consulting" } satisfies L,
  text: {
    fr: "Pour un événement, une campagne ou vos équipes, nos produits promotionnels vous aident à développer la notoriété de votre marque, à fidéliser et à créer des liens forts avec votre public.",
    en: "Whether it’s for an event, a campaign, or your team, our promotional products help you build brand recognition, foster loyalty, and create meaningful connections with your audience.",
  } satisfies L,
  cta: { fr: "Demander un devis", en: "Request a Quote" } satisfies L,
};

export const cta = {
  image: "/images/services/cta-tailored.jpg",
  title: { fr: "Besoin d’articles", en: "Need" } satisfies L,
  titleAccent: { fr: "promotionnels sur mesure\u00a0?", en: "Custom Promotional Items?" } satisfies L,
  text: {
    fr: "Dites-nous ce dont vous avez besoin et recevez un devis adapté dès aujourd’hui.",
    en: "Tell us your requirements and get a tailored quote today.",
  } satisfies L,
};
