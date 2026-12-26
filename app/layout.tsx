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

// Marks the first load, so the entrance plays once and page changes only slide.
// The text waits until the page has been drawn, which gets the page on screen
// sooner. Chrome can show its own dark background for as long as that takes.
// The landing page also plays its loading intro, once a visit: it starts
// to fade at 4.4s, the text rises at 4.7s, and it is gone at 5s. A click, tap or
// key skips it. The last timer clears everything, so the intro can never stay
// over the page. Its steps are timed in styles/motion.css.
const arrivalScript = `(function(d,f,t){var hold=0;try{if(location.pathname==="/"&&!sessionStorage.getItem("intro")&&matchMedia("(prefers-reduced-motion: no-preference)").matches){sessionStorage.setItem("intro","seen");d.intro="wait";hold=4400}}catch(e){}d.arriving="wait";function go(){if(d.arriving)d.arriving="go"}function leave(){delete d.intro;go()}f(function(){f(function(){if(!d.intro)return go();d.intro="play";t(go,hold+300);t(leave,hold+600);addEventListener("pointerdown",leave,{once:true});addEventListener("keydown",leave,{once:true})})});t(function(){delete d.intro;delete d.arriving},hold?7500:2000)})(document.documentElement.dataset,requestAnimationFrame,setTimeout)`;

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
