import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import { Footer, Header } from "@/components/site-shell";
import { profile, seo } from "@/data/portfolio";
import { PageTransitionProvider } from "@/components/motion/page-transition";
import { getLanguage } from "@/lib/language-server";
import { LanguageProvider } from "@/components/language-provider";
import { getProfile, getSeo } from "@/data/localized-content";
import { PreviewCursor } from "@/components/motion/cursor";

const baseMetadata: Metadata = {
  title: {
    default: seo.title,
    template: "%s | Alfin Syawalan",
  },
  description: seo.description,
  applicationName: "Alfin Syawalan Portfolio",
  authors: [{ name: profile.name }],
  keywords: seo.keywords,
  metadataBase: new URL(
    profile.siteUrl ??
      process.env.NEXT_PUBLIC_SITE_URL ??
      "http://localhost:3000",
  ),
  ...(profile.siteUrl || process.env.NEXT_PUBLIC_SITE_URL
    ? { alternates: { canonical: "/" } }
    : {}),
  openGraph: {
    title: seo.shareTitle,
    description: profile.tagline,
    type: "website",
    locale: "en_US",
    siteName: "Alfin Syawalan",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.title}. ${profile.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.shareTitle,
    description: profile.tagline,
  },
  robots: { index: true, follow: true },
};
export async function generateMetadata(): Promise<Metadata> {
  const language = await getLanguage();
  const localized = getSeo(language);
  const localizedProfile = getProfile(language);
  return {
    ...baseMetadata,
    description: localized.description,
    keywords: localized.keywords,
    openGraph: {
      ...baseMetadata.openGraph,
      description: localizedProfile.tagline,
      locale: language === "id" ? "id_ID" : "en_US",
    },
    twitter: { ...baseMetadata.twitter, description: localizedProfile.tagline },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#111410" },
    { media: "(prefers-color-scheme: light)", color: "#f2f1e9" },
  ],
};

const themeInit = `(function(){try{var t=localStorage.getItem('as-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`;

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const language = await getLanguage();
  return (
    <html
      lang={language}
      data-theme="dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <div id="top" aria-hidden="true" />
        <LanguageProvider language={language}>
          <PageTransitionProvider>
            <Header />
            {children}
            <Footer />
            <PreviewCursor />
          </PageTransitionProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
