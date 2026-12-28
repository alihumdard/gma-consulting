import { Great_Vibes, Manrope } from "next/font/google";

// Brand guide: Manrope only. Regular for text, Medium for labels, Bold for titles.
export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

// Handwriting used only for the leader's signature on the Team page (decoration, not text).
export const signature = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
