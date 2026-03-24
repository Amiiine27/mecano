import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from '../components/layout/Navbar';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mon Mécano",
  description: "Réparation et entretien auto — devis gratuit sous 24h",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        {/* PWA — relie le manifest et configure l'app mobile */}
        <link rel="manifest" href="/manifest.json" />
        {/* iOS spécifiquement ne lit pas le manifest, ces meta sont obligatoires */}
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Mécano" />
        <meta name="theme-color" content="#facc15" />
      </head>
      <body className={inter.className}>
        <Navbar/> 
        {children}
      </body>
    </html>
  );
}