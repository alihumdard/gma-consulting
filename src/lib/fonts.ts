import { Manrope } from "next/font/google";

// Brand guide: Manrope only. Regular for text, Medium for labels, Bold for titles.
export const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});
