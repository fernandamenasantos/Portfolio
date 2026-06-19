import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fer · 3D Artist Portfolio",
  description: "3D Artist specializing in stylized, game-ready props, environments and characters — modeled in Blender & Maya with PBR materials.",
  metadataBase: new URL('https://www.fernandamena.com'),
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
  openGraph: {
    title: "Fer · 3D Artist Portfolio",
    description: "3D Artist specializing in stylized, game-ready props, environments and characters — modeled in Blender & Maya with PBR materials.",
    url: 'https://www.fernandamena.com',
    siteName: "Fer · 3D Artist Portfolio",
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Fer 3D Artist Portfolio' }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Fer · 3D Artist Portfolio",
    description: "3D Artist specializing in stylized, game-ready props, environments and characters — modeled in Blender & Maya with PBR materials.",
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
        <Nav />
        {children}
      </body>
    </html>
  );
}
