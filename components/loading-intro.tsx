import { MousePointer2 } from "lucide-react";
import type { CSSProperties } from "react";

import { profile } from "@/constants";

const corners = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-bottom-1 -right-1",
];

/**
 * The name being laid out on the grid, shown over the landing page each
 * time it loads. The script in app/layout.tsx starts it, and styles/motion.css moves it.
 */
export function LoadingIntro() {
  return (
    <div
      aria-hidden="true"
      className="loading-intro fixed inset-0 z-50 place-items-center overflow-hidden bg-background"
    >
      <div className="intro-dots absolute inset-0" />
      <div className="intro-sheet absolute inset-0 overflow-hidden bg-card">
        <div className="intro-grid bg-paper-grid absolute -inset-16" />
      </div>

      <div className="intro-layers relative">
        <div className="intro-box relative px-6 py-3 md:px-10 md:py-5">
          <p className="font-heading text-6xl font-bold tracking-tighter text-primary md:text-8xl">
            {[...profile.name].map((letter, index) => (
              <span
                key={index}
                className="intro-letter inline-block"
                style={{ "--letter": index } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </p>

          <div className="intro-frame absolute inset-0 border-2 border-highlight">
            {corners.map((corner) => (
              <span
                key={corner}
                className={`absolute size-2 border-2 border-highlight bg-card ${corner}`}
              />
            ))}
          </div>
          {/* The pointer that drags the frame open. */}
          <div className="intro-pointer absolute inset-0">
            <MousePointer2 className="absolute top-full left-full size-6 fill-highlight text-card" />
          </div>

          <p className="intro-note type-label absolute top-full left-1/2 mt-4 -translate-x-1/2 bg-highlight px-2 py-1 whitespace-nowrap text-background">
            <span
              className="intro-typed inline-block"
              style={{ "--letters": profile.role.length } as CSSProperties}
            >
              {profile.role}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
