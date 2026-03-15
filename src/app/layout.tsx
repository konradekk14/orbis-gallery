import type { Metadata } from "next";
import { Jost, Geist_Mono } from "next/font/google";
import "./globals.css";

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orbis — AI-Generated Concept Gallery",
  description:
    "Orbis is a concept-generated gallery born from the dialogue between human curiosity and machine creativity. Explore scroll-driven visual art.",
  openGraph: {
    title: "Orbis — AI-Generated Concept Gallery",
    description:
      "Explore scroll-driven visual art born from the dialogue between human curiosity and machine creativity.",
    type: "website",
    locale: "en_US",
    siteName: "Orbis",
  },
  twitter: {
    card: "summary_large_image",
    title: "Orbis — AI-Generated Concept Gallery",
    description:
      "Explore scroll-driven visual art born from the dialogue between human curiosity and machine creativity.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jost.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
