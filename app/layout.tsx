import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SITE_URL } from "@/lib/site";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}`),

  title: {
    default:
      "Qrbuddy | Operational Workflow & Management Platform",
    template: "%s | Qrbuddy by Intellisia",
  },

  description:
    "Qrbuddy is an operational control platform that helps organizations manage requests, workflows, SOPs, assets, audits, feedback, compliance and approvals in one system.",

  keywords: [
    "operations management software",
    "workflow management software",
    "operational workflow platform",
    "business operations software",
    "service request management",
    "SOP management software",
    "task management for operations",
    "asset management software",
    "audit management software",
    "compliance management software",
    "facility management software",
    "operational excellence software",
    "Qrbuddy",
    "Intellisia Technologies",
  ],

  openGraph: {
    title:
      "Qrbuddy | Operational Workflow & Management Platform",

    description:
      "Turn operational complexity into accountable execution with Qrbuddy.",

    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} scroll-smooth`}>
      <body className="m-0 bg-white font-sans text-[#0b1b2b]">
        <Header />
        {children}
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
