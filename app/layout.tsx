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

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: `${profile.name}, ${profile.role}. ${intro.text[0]}`,
};

// Runs before the first paint so a dark visitor never sees a light flash.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

// Marks the first load, so the entrance plays once and page changes only slide.
const arrivalScript = `(function(d){d.dataset.arriving="";setTimeout(function(){delete d.dataset.arriving},2000)})(document.documentElement)`;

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
