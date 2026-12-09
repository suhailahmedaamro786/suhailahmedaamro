import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollMotion from "@/components/ScrollMotion";

const inter = Inter({ subsets: ["latin"] });

const siteUrl = "https://suhailahmedaamro.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }], shortcut: ["/icon.svg"], apple: ["/icon.svg"] },
  title: {
    default: "Suhail Ahmed Aamro | Full-Stack Developer & AI Engineer",
    template: "%s | Suhail Ahmed Aamro",
  },
  description:
    "Official portfolio of Suhail Ahmed Aamro, Founder of SK DEV TEAM in Dadu, Sindh, Pakistan. Explore web development, AI projects, Python applications and software solutions.",
  applicationName: "Suhail Ahmed Aamro Portfolio",
  keywords: [
    "Suhail Ahmed Aamro",
    "SK DEV TEAM",
    "Full-Stack Developer",
    "AI Engineer",
    "Web Developer Pakistan",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "Python",
    "Dadu Sindh",
    "Software Projects",
  ],
  authors: [{ name: "Suhail Ahmed Aamro" }],
  creator: "Suhail Ahmed Aamro",
  publisher: "Suhail Ahmed Aamro",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Suhail Ahmed Aamro | Full-Stack Developer & AI Engineer",
    description:
      "Explore web applications, AI projects, Python tools and software work by Suhail Ahmed Aamro, Founder of SK DEV TEAM.",
    type: "website",
    images: [{ url: "/sa-logo.svg", width: 128, height: 128, alt: "SA — Suhail Ahmed Aamro" }],
    url: siteUrl,
    siteName: "Suhail Ahmed Aamro Portfolio",
    locale: "en_PK",
  },
  twitter: {
    card: "summary",
    images: ["/sa-logo.svg"],
    title: "Suhail Ahmed Aamro | Developer & AI Engineer",
    description:
      "Web development, AI projects, Python applications and software solutions by Suhail Ahmed Aamro.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg">Skip to content</a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main id="main-content" className="flex-grow"><ScrollMotion>{children}</ScrollMotion></main>
            <Footer />
            <WhatsAppFloat />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
