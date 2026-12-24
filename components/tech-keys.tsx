import { Database } from "lucide-react";
import type { ReactNode } from "react";

import type { TechName } from "@/types";

/** Small drawn logos. Next.js and Vercel follow the text colour. */
const icons: Record<TechName, ReactNode> = {
  TypeScript: (
    <svg viewBox="0 0 24 24">
      <rect width="24" height="24" rx="3" fill="#3178c6" />
      <path
        d="M4.5 11.5h8M8.5 11.5V20M20 13c-.8-1-1.8-1.5-3-1.5-1.5 0-2.5.8-2.5 2 0 2.9 5.7 1.5 5.7 4.5 0 1.3-1.2 2.2-2.9 2.2-1.4 0-2.5-.6-3.3-1.7"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
      />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#149eca" strokeWidth="1.25">
      <circle cx="12" cy="12" r="2" fill="#149eca" stroke="none" />
      <ellipse cx="12" cy="12" rx="11" ry="4.25" />
      <ellipse cx="12" cy="12" rx="11" ry="4.25" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="11" ry="4.25" transform="rotate(120 12 12)" />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="12" fill="currentColor" />
      <path
        d="M8.5 17V7.5L18 20M15.5 7v7"
        fill="none"
        stroke="var(--card)"
        strokeWidth="1.75"
      />
    </svg>
  ),
  Tailwind: (
    <svg viewBox="0 0 24 24" fill="#06b6d4">
      <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12 4.8zM6 12c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C7.666 17.818 9.027 19.2 12 19.2c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6 12z" />
    </svg>
  ),
  PostgreSQL: <Database color="#4a86b8" />,
  Vercel: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5 23 21.5H1z" />
    </svg>
  ),
};

/** The main tools as a row of keycaps that tap one after another. */
export function TechKeys({ names }: { names: TechName[] }) {
  return (
    <ul
      aria-label="Main tools"
      className="flex flex-wrap items-center justify-center gap-3 md:gap-4"
    >
      {names.map((name, index) => (
        <li
          key={name}
          className="tech-key press-ink type-label-lg flex items-center gap-2 rounded-md border border-ink bg-card cursor-pointer px-3 py-2 select-none [--ink-depth:3px] md:px-4 [&_svg]:size-5"
          style={{ animationDelay: `${800 + index * 100}ms` }}
        >
          <span aria-hidden="true">{icons[name]}</span>
          {name}
        </li>
      ))}
    </ul>
  );
}
