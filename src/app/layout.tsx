import type { Metadata, Viewport } from "next";
import { VT323 } from "next/font/google";
import { HOME_DESCRIPTION, SITE_NAME, SITE_URL, baseOpenGraph } from "./seo";
// Global CSS — import order here IS the cascade order, mirroring the original
// CRA page (index.html <head> Bootstrap 4 CDN link first, bundled CSS after):
// 1. vendored Bootstrap 4 (CDN copy), 2. npm Bootstrap 5 (react-bootstrap), 3. site.
// If these ever load out of order, Bootstrap's `:root` variables (--teal/--gray)
// and `body` font-family override the site palette and the VT323 font.
import "../vendor/bootstrap-4.3.1.min.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "../index.scss";
// The root not-found page is part of every route's tree, so Next.js preloads
// its stylesheets on every page: the 404's own, TextLink's, and the (main)
// layout's (header menu, menu links, background toggle), since the 404 renders
// inside that layout. Wherever those styles are not otherwise used (any page
// but the 404 and the home page; the goat and appetta pages for the layout),
// Chrome then warns "preloaded but not used". Bundling them with the global
// CSS costs the same bytes (the preload downloaded them anyway) and keeps the
// console clean.
import "../components/atoms/TextLink/TextLink.scss";
import "../components/atoms/MenuLink/MenuLink.scss";
import "../components/atoms/BackgroundToggle/BackgroundToggle.scss";
import "../components/molecules/HeaderMenu/HeaderMenu.scss";
import "../components/pages/NotFound/NotFound.scss";

// Self-hosted at build time by next/font: no request to Google Fonts at
// runtime (no visitor IP sent to a third party, no external origin in the
// CSP). index.scss applies it through the --font-vt323 variable.
const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-vt323",
});

export const metadata: Metadata = {
  // Absolute base used to resolve relative social/OG image URLs
  // (avoids the localhost fallback in the metadataBase warning).
  metadataBase: new URL(SITE_URL),
  // Pages set a short title; the template appends the site name.
  title: {
    default: "Denise Moscon | Senior Frontend Engineer",
    template: `%s | ${SITE_NAME}`,
  },
  description: HOME_DESCRIPTION,
  keywords: [
    "front-end",
    "sviluppo front-end",
    "frontend",
    "front-end developer",
    "front-end development",
    "reactjs",
    "react",
    "react native",
    "next.js",
    "typescript",
    "senior frontend engineer",
    "sviluppatore front-end milano",
    "milano web developer",
    "web developer",
  ],
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      {
        url: "/android-icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    apple: [
      { url: "/logo192.png" },
      { url: "/apple-icon-57x57.png", sizes: "57x57", type: "image/png" },
      { url: "/apple-icon-60x60.png", sizes: "60x60", type: "image/png" },
      { url: "/apple-icon-72x72.png", sizes: "72x72", type: "image/png" },
      { url: "/apple-icon-76x76.png", sizes: "76x76", type: "image/png" },
      { url: "/apple-icon-114x114.png", sizes: "114x114", type: "image/png" },
      { url: "/apple-icon-120x120.png", sizes: "120x120", type: "image/png" },
      { url: "/apple-icon-144x144.png", sizes: "144x144", type: "image/png" },
      { url: "/apple-icon-152x152.png", sizes: "152x152", type: "image/png" },
      { url: "/apple-icon-180x180.png", sizes: "180x180", type: "image/png" },
    ],
  },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  openGraph: {
    ...baseOpenGraph,
    title: "Denise Moscon | Senior Frontend Engineer",
    description: HOME_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
  },
  other: {
    "msapplication-TileColor": "#018C99",
    "msapplication-TileImage": "/ms-icon-144x144.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Browser extensions (e.g. the one injecting cz-shortcut-listen) add
    // attributes to <html>/<body> before React hydrates, which would
    // otherwise trigger a hydration-mismatch warning. suppressHydrationWarning
    // only skips attribute checks on these two elements — their children are
    // still validated.
    <html lang="en" className={vt323.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
