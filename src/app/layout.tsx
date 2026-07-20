import type { Metadata } from "next";
import { Inter, Outfit, Syne, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import ClientWrapper from "@/components/ClientWrapper";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NIKHIL | 3D Artist - Modeling, Rendering & Visual Production",
  description: "Explore the premium 3D art portfolio of Nikhil. Specializing in high-quality 3D modeling, photorealistic rendering, and visual production.",
  robots: {
    index: false,
    follow: false,
  },
  keywords: [
    "Nikhil",
    "3D Artist",
    "3D Modeling",
    "Rendering",
    "Visual Production",
    "Blender",
    "3ds Max",
    "ZBrush",
    "Photoshop",
  ],
  authors: [{ name: "Nikhil" }],
  openGraph: {
    title: "NIKHIL | 3D Artist - Modeling, Rendering & Visual Production",
    description: "Explore the premium 3D art portfolio of Nikhil. Specializing in high-quality 3D modeling, photorealistic rendering, and visual production.",
    url: "https://nikhilvt.dev",
    siteName: "Nikhil Portfolio",
    images: [
      {
        url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&h=630&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Nikhil Portfolio Cover",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NIKHIL | 3D Artist - Modeling, Rendering & Visual Production",
    description: "Explore the premium 3D art portfolio of Nikhil. Specializing in high-quality 3D modeling, photorealistic rendering, and visual production.",
    images: ["https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&h=630&auto=format&fit=crop"],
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
      className={`${inter.variable} ${outfit.variable} ${syne.variable} ${cormorant.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full bg-background-dark text-white selection:bg-white selection:text-black">
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
