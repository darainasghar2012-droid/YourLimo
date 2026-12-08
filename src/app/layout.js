import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import MobileTabBar from "./components/MobileTabBar";
import BrandIntro from "./components/BrandIntro";
import { SpeedInsights } from "@vercel/speed-insights/next";

const siteUrl = "https://yourlimo.ca";
const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LimousineService",
  name: "Niagara Black Limo",
  url: siteUrl,
  telephone: "+1-416-454-5125",
  email: "Info@NiagaraBlackLimo.com",
  description:
    "Luxury chauffeur transportation serving Niagara Falls and selected destinations across Ontario.",
  areaServed: [
    "Niagara Falls, Ontario",
    "St. Catharines, Ontario",
    "Toronto, Ontario",
    "GTA, Ontario",
    "Hamilton, Ontario",
  ],
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Niagara Falls Limousine Service | Niagara Black Limo",
    template: "%s | Niagara Black Limo",
  },
  description:
    "Book a Niagara Falls limousine service for airport transfers, corporate travel, weddings, and private chauffeur transportation across Niagara and Ontario.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: siteUrl,
    siteName: "Niagara Black Limo",
    title: "Niagara Falls Limousine Service | Niagara Black Limo",
    description:
      "Private chauffeur transportation for Niagara Falls, airport transfers, business travel, and special occasions.",
  },
  twitter: {
    card: "summary",
    title: "Niagara Falls Limousine Service | Niagara Black Limo",
    description:
      "Private chauffeur transportation for Niagara Falls, airport transfers, business travel, and special occasions.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col bg-background text-foreground pb-24 lg:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <BrandIntro />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        <MobileTabBar />
        <SpeedInsights />
      </body>
    </html>
  );
}