import type { Metadata } from "next";
import "./globals.css";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { UserHUD } from "@/components/hud/UserHUD";

export const metadata: Metadata = {
  title: "Let's Play Video Games | Enter the Gaming Metaverse",
  description: "Embark on an epic quest to conquer your next party! Mobile game truck rentals reimagined as an immersive gaming metaverse for events in Central Texas.",
  keywords: ["game truck", "mobile gaming", "party rental", "metaverse", "Central Texas", "Austin", "birthday party", "corporate events", "veteran-owned"],
  openGraph: {
    title: "Let's Play Video Games | Gaming Metaverse",
    description: "Your quest awaits. Book an epic mobile gaming experience.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen">
        <Navigation />
        <UserHUD />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
