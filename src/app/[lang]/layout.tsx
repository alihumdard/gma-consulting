import type { Metadata } from "next";
import { lang } from "next/root-params";
import { heading, manrope } from "@/lib/fonts";
import { locales } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "GMA Consulting", template: "%s | GMA Consulting" },
};

export async function generateStaticParams() {
  return locales.map((l) => ({ lang: l }));
}

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  return (
    <html lang={await lang()} className={`${manrope.variable} ${heading.variable} antialiased`}>
      <body className="min-h-screen font-sans">{children}</body>
    </html>
  );
}
