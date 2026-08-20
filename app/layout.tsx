import type { Metadata } from "next";
import "./globals.css";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.intellisiatechnologies.com"),
  title: {
    default: "Intellisia Technologies | Hospital Operational Excellence",
    template: "%s | Intellisia Technologies",
  },
  description:
    "Intellisia Technologies builds operational software for hospitals. Qrbuddy connects service requests, SOPs, assets, audits, feedback and compliance into measurable workflows.",
  keywords: [
    "hospital operations software",
    "hospital workflow management",
    "hospital SOP management",
    "hospital helpdesk software",
    "hospital asset management",
    "hospital compliance software",
    "Qrbuddy",
  ],
  openGraph: {
    title: "Intellisia Technologies | Hospital Operational Excellence",
    description:
      "Turn complex hospital operations into simple, SOP-driven, measurable workflows.",
    type: "website",
  },
  robots: { index: true, follow: true },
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
