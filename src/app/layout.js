import { Inter } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/common/Preloader";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";

const inter = Inter({ subsets: ["latin"] });

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#181c20",
};

export const metadata = {
  title: {
    default:
      "SA Coro Pack | ISO 9001:2015 Corrugated Boxes & Industrial Packaging in Pune",
    template: "%s | SA Coro Pack",
  },
  description:
    "ISO 9001:2015 certified corrugated box, industrial BOPP tape, and protective packaging rolls manufacturer in Pune, Maharashtra since 2005. Custom 3-ply, 5-ply, and 7-ply cartons for B2B supply chains.",
  keywords: [
    "SA Coro Pack",
    "corrugated box manufacturer Pune",
    "industrial packaging Maharashtra",
    "3-ply 5-ply 7-ply corrugated boxes",
    "BOPP packaging tapes Pune",
    "printed corrugated cartons",
    "EPE foam and bubble wrap rolls",
    "ISO 9001:2015 packaging company",
  ],
  icons: {
    icon: "/images/splash-logo.png",
    apple: "/images/splash-logo.png",
  },
  openGraph: {
    title: "SA Coro Pack | Premium Box & Tape Packaging Solutions",
    description:
      "Reliable. Renewable. Customizable. ISO 9001:2015 certified corrugated cartons, industrial tapes, and protective wraps manufactured in Pune since 2005.",
    type: "website",
    locale: "en_IN",
    siteName: "SA Coro Pack",
    images: [
      {
        url: "/images/hero/factory-hero.jpg",
        width: 1200,
        height: 630,
        alt: "SA Coro Pack Industrial Corrugated Box Manufacturing Facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SA Coro Pack | Premium Box & Tape Packaging Solutions",
    description:
      "ISO 9001:2015 certified corrugated boxes, industrial tapes, and protective packaging rolls from Pune.",
    images: ["/images/hero/factory-hero.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-white text-brand-charcoal antialiased`}
      >
        <Preloader />
        <Navbar />
        <main className="w-full flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}