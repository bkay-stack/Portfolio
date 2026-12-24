import type { Metadata } from "next";
import { Mona_Sans, Proza_Libre, Spline_Sans_Mono } from "next/font/google";

import { intro, profile } from "@/constants";
import "./globals.css";

const monaSans = Mona_Sans({
  variable: "--font-mona-sans",
  subsets: ["latin"],
});

const prozaLibre = Proza_Libre({
  variable: "--font-proza-libre",
  weight: ["400", "600"],
  subsets: ["latin"],
});

const splineSansMono = Spline_Sans_Mono({
  variable: "--font-spline-sans-mono",
  subsets: ["latin"],
});

// Vercel sets this to the live address, which link previews need in full.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(
    productionHost ? `https://${productionHost}` : "http://localhost:3000",
  ),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: `${profile.name}, ${profile.role}. ${intro.text[0]}`,
  openGraph: { type: "website", siteName: profile.name, locale: "en" },
  twitter: { card: "summary_large_image" },
};

// Runs before the first paint so a dark visitor never sees a light flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

// A reload shows all the text at once. Set to true to bring its entrance back.
const animateOnReload = false;

// Marks the first load, so the entrance plays once and page changes only slide.
// The text waits until the page has been drawn, which gets the page on screen
// sooner.
const arrivalScript = `(function(d,f){var n=performance.getEntriesByType("navigation")[0];if(!${animateOnReload}&&n&&n.type==="reload")return;d.arriving="wait";f(function(){f(function(){if(d.arriving)d.arriving="go"})});setTimeout(function(){delete d.arriving},2000)})(document.documentElement.dataset,requestAnimationFrame)`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${monaSans.variable} ${prozaLibre.variable} ${splineSansMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: themeScript + ";" + arrivalScript }}
        />
      </head>
      <body className="bg-paper-grid flex min-h-full flex-col">{children}</body>
    </html>
  );
}
