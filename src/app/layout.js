import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import {
  getMenuItems,
  getLogo,
  getFooterMenuItems,
  getHomePageData,
} from "@/lib/wordpress";
import Header from "@/components/sections/layout/Header";
import Footer from "@/components/sections/layout/Footer";
import CookieBanner from "@/components/ui/CookieBaner";

const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export async function generateMetadata() {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query { favicon: mediaItem(id: "favicon", idType: SLUG) { sourceUrl } }`,
    }),
    next: { revalidate: 3600 },
  });

  const json = await res.json();
  const faviconUrl = json?.data?.favicon?.sourceUrl;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      template: "%s | Presco Philippines Corporation",
      default: "Presco Philippines Corporation",
    },
    description:
      "Presco Philippines Corporation supports responsible financial recovery and portfolio management services in the Philippines.",
    keywords: [
      "debt collection Philippines",
      "financial recovery Philippines",
      "portfolio management",
      "NPC compliant",
      "responsible servicing",
      "Presco Philippines",
    ],
    openGraph: {
      type: "website",
      locale: "en_PH",
      url: SITE_URL,
      siteName: "Presco Philippines Corporation",
      title: "Presco Philippines Corporation",
      description:
        "Presco Philippines Corporation supports responsible financial recovery and portfolio management services in the Philippines.",
    },
    twitter: {
      card: "summary_large_image",
      title: "Presco Philippines Corporation",
      description:
        "Presco Philippines Corporation supports responsible financial recovery and portfolio management services in the Philippines.",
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
    icons: {
      icon: faviconUrl,
      apple: faviconUrl,
    },
  };
}

export default async function RootLayout({ children }) {
  const [menuItems, logo, footerMenuItems, { page }] = await Promise.all([
    getMenuItems(),
    getLogo(),
    getFooterMenuItems(),
    getHomePageData(),
  ]);

  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col max-w-[1920px] mx-auto">
        <Header menuItems={menuItems} logo={logo} />
        {children}
        <Footer
          menuItems={footerMenuItems}
          logo={logo}
          footerData={page?.footerSection}
        />
        <CookieBanner></CookieBanner>
      </body>
    </html>
  );
}
