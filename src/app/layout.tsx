import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteConfig } from "@/config/site";
const sans = localFont({ src: [
 { path: "../../public/fonts/dm-sans-0.ttf", weight: "400" },
 { path: "../../public/fonts/dm-sans-1.ttf", weight: "500" },
 { path: "../../public/fonts/dm-sans-2.ttf", weight: "600" },
 { path: "../../public/fonts/dm-sans-3.ttf", weight: "700" },
], variable: "--font-body", display: "swap" });
const serif = localFont({ src: "../../public/fonts/libre-caslon-0.ttf", variable: "--font-heading", display: "swap" });
export const metadata: Metadata = {
 metadataBase: new URL(siteConfig.url), title: siteConfig.title, description: siteConfig.description,
 robots: { index: false, follow: false }, icons: { icon: "/icon.svg" },
 openGraph: { title: siteConfig.title, description: siteConfig.description, locale: "pt_BR", type: "website", images: [{ url: "/images/attico-0.webp", width: 1192, height: 730, alt: "Cozinha planejada de referência SCA" }] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
 return <html lang="pt-BR" className={`${sans.variable} ${serif.variable}`}><body>{children}</body></html>;
}
