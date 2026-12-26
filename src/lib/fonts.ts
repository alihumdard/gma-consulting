import { Lora, Manrope } from "next/font/google";

// Body text: Manrope (brand guide). Headings: serif, as in the mockups.
export const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const heading = Lora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});
