import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Kaoutar Labjioui | Full Stack Developer",
    template: "%s | Kaoutar Labjioui",
  },
  description:
    "Full Stack Developer specializing in Java/Spring Boot and React/Angular. Building scalable backend systems with modern frontends. OCP Certified Java Professional.",
  keywords: [
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot",
    "Angular",
    "React",
    "Next.js",
    "Kaoutar Labjioui",
    "Morocco Developer",
    "Backend Developer",
    "Frontend Developer",
    "REST API",
    "Web Developer",
  ],
  authors: [{ name: "Kaoutar Labjioui" }],
  creator: "Kaoutar Labjioui",
  publisher: "Kaoutar Labjioui",
  metadataBase: new URL("https://kaoutar-labjioui.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://kaoutar-labjioui.vercel.app",
    title: "Kaoutar Labjioui | Full Stack Developer",
    description:
      "Full Stack Developer specializing in Java/Spring Boot and React/Angular. Building scalable backend systems with modern frontends.",
    siteName: "Kaoutar Labjioui Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Kaoutar Labjioui - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kaoutar Labjioui | Full Stack Developer",
    description:
      "Full Stack Developer specializing in Java/Spring Boot and React/Angular. Building scalable backend systems with modern frontends.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Add your verification codes here when available
    // google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        suppressHydrationWarning
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0a]`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
