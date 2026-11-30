
import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const SITE_URL = "https://resources.qrbuddy.in";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "QRBuddy | Connected Operations Management Platform",
    template: "%s | QRBuddy",
  },

  description:
    "QRBuddy is a connected operations management platform that helps organizations manage workflows, service requests, SOPs, assets, audits, feedback, compliance and approvals in one place.",

  applicationName: "QRBuddy",

  keywords: [
    "QRBuddy",
    "QRBuddy platform",
    "operations management software",
    "workflow management software",
    "operational workflow platform",
    "business operations software",
    "service request management",
    "SOP management software",
    "asset management software",
    "audit management software",
    "compliance management software",
    "facility management software",
    "operational excellence software",
    "QR code asset management",
    "enterprise operations platform",
  ],

  openGraph: {
    title: "QRBuddy | Connected Operations Management Platform",
    description:
      "Bring workflows, assets, service requests, inspections and business processes together with QRBuddy.",
    siteName: "QRBuddy",
    url: SITE_URL,
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "QRBuddy | Connected Operations Management Platform",
    description:
      "A connected platform for managing workflows, assets, service requests and everyday business operations.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} scroll-smooth`}>
      <body className="m-0 bg-white font-sans text-[#0b1b2b] antialiased">
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
