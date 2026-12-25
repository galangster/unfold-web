import type { Metadata } from "next";
import { Frank_Ruhl_Libre, Instrument_Serif, Inter, Source_Serif_4 } from "next/font/google";
import { APP_STORE_URL } from "@/lib/site";
import "./globals.css";

// The free face closest to the app's own titles, whose license does not cover the web.
const instrument = Instrument_Serif({ variable: "--font-serif", subsets: ["latin"], weight: "400" });

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Scripture, in the app's default reading font.
const source = Source_Serif_4({ variable: "--font-reading", subsets: ["latin"], preload: false });

// Hebrew words in the study methods.
const hebrew = Frank_Ruhl_Libre({ variable: "--font-hebrew", subsets: ["hebrew"], preload: false });

// Runs before the first paint, so a saved choice never flashes.
const THEME = `try{var t=localStorage.getItem("theme")}catch(e){}document.documentElement.classList.toggle("dark",t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)`;

export const metadata: Metadata = {
  // Required for og:image / twitter:image to resolve to absolute URLs.
  // Without it Next falls back to http://localhost:3000 and every share
  // card breaks.
  metadataBase: new URL("https://unfoldapp.co"),
  title: "Unfold: Personal Bible Study & Daily Devotional App",
  description:
    "Unfold is a personal Bible study app for iPhone and iPad. Daily devotionals written around your life, a full offline Bible, and a prayer journal. Free to download.",
  alternates: {
    canonical: "/",
  },
  // Proves site ownership to Google Search Console. Removing it ends the
  // verification. Vercel drops ".html" from exported files, so Google's
  // file method can't be used here.
  verification: {
    google: "mNNM_ggQzO856ha-QupzehIDEI_Y1dJXFtNjPM_I2_8",
  },
  openGraph: {
    title: "Unfold: Personal Bible Study & Daily Devotional App",
    description:
      "Daily devotionals written around your life, a full offline Bible, and a prayer journal.",
    type: "website",
    siteName: "Unfold",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unfold: Personal Bible Study & Daily Devotional App",
    description:
      "Daily devotionals written around your life, a full offline Bible, and a prayer journal.",
  },
};

const SITE = "https://unfoldapp.co";

// Keep entity facts stable. Current versions and ratings belong on the App Store.
const ORG_SCHEMA = {
  "@type": "Organization",
  "@id": `${SITE}/#publisher`,
  name: "The Creative Co. Marketing Firm LLC",
  url: SITE,
  logo: `${SITE}/app-icon.png`,
  email: "support@unfoldapp.co",
};

const APP_SCHEMA = {
  "@type": "MobileApplication",
  "@id": `${SITE}/#app`,
  name: "Unfold: Personal Bible Study",
  alternateName: "Unfold",
  applicationCategory: "LifestyleApplication",
  applicationSubCategory: "Bible Study",
  operatingSystem: "iOS / iPadOS 16.4 or later",
  inLanguage: "en",
  url: SITE,
  installUrl: APP_STORE_URL,
  image: `${SITE}/app-icon.png`,
  downloadUrl: APP_STORE_URL,
  identifier: { "@type": "PropertyValue", propertyID: "App Store ID", value: "6760814444" },
  featureList: [
    "Personalized daily devotionals",
    "Offline Bible reader (BSB and KJV)",
    "32 Bible study methods",
    "Verse highlighting",
    "Prayer journal",
  ],
  sameAs: [APP_STORE_URL],
  description:
    "Personalized daily devotionals and Bible study for iPhone and iPad. Unfold builds each day's reading around your spiritual season, with 32 named study methods, verse highlighting in the Berean Standard Bible and King James Version, guided reflection prompts and a prayer journal.",
  publisher: { "@id": `${SITE}/#publisher` },
  creator: { "@type": "Person", "@id": `${SITE}/about#founder`, name: "Nick Galang" },
  // Only the two products the page actually sells. The App Store also lists a
  // $44.99 Annual SKU that this page never renders; importing it here would
  // recreate the price contradiction this block exists to fix.
  offers: [
    {
      "@type": "Offer",
      name: "Unfold (free)",
      price: "0",
      priceCurrency: "USD",
      category: "free",
    },
    {
      "@type": "Offer",
      name: "Unfold Premium (Monthly)",
      price: "9.99",
      priceCurrency: "USD",
      category: "subscription",
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Unfold Premium (Yearly)",
      price: "69.99",
      priceCurrency: "USD",
      category: "subscription",
      availability: "https://schema.org/InStock",
    },
  ],
};

const SITE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [ORG_SCHEMA, APP_SCHEMA, {
    "@type": "WebSite",
    "@id": `${SITE}/#website`,
    name: "Unfold: Personal Bible Study",
    alternateName: "Unfold",
    url: SITE,
    publisher: { "@id": `${SITE}/#publisher` },
    inLanguage: "en",
  }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrument.variable} ${inter.variable} ${source.variable} ${hebrew.variable}`} suppressHydrationWarning>
      <body className="antialiased font-sans">
        <script dangerouslySetInnerHTML={{ __html: THEME }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA) }}
        />
        {children}
      </body>
    </html>
  );
}
