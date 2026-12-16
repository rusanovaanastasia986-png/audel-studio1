import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource-variable/manrope/index.css";
import "lenis/dist/lenis.css";
import "./styles/globals.css";
import "./styles/frame.css";
import "./styles/hero.css";
import "./styles/sections.css";
import "./styles/motion.css";
import type { Metadata } from "next";
import { images } from "./content/images";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: "AUREL Studio® — Архитектура и интерьеры",
  description:
    "Шесть проектов частных домов и интерьеров AUREL Studio. Независимый концепт архитектурной студии для портфолио.",
  openGraph: {
    images: [images.silentHouse.src],
    type: "website",
    locale: "ru_RU",
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
