import type { Metadata } from "next";
import { heading, manrope } from "@/lib/fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: "Admin | GMA Consulting",
  robots: { index: false, follow: false },
};

// Separate root layout: the admin panel is English-only and outside /[lang].
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" className={`${manrope.variable} ${heading.variable} antialiased`}>
      <body className="min-h-screen bg-paper font-sans">{children}</body>
    </html>
  );
}
