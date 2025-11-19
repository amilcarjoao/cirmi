import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar";

export const metadata: Metadata = {
  title: "CIRMI – Congo Institut of Risk Management and Insurance",
  description:
    "Cabinet de conseil spécialisé en gestion des risques, services financiers et assurance en RDC.",
  icons: {
    icon: "/images/faviconpng.png",
    shortcut: "/images/faviconpng.png",
    apple: "/images/faviconpng.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>
        <NavBar />
        {children}
      </body>
    </html>
  );
}
