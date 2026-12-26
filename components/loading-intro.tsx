import { profile } from "@/constants";

const corners = [
  "-top-1 -left-1",
  "-top-1 -right-1",
  "-bottom-1 -left-1",
  "-bottom-1 -right-1",
];

/**
 * The name being laid out on the grid, shown once a visit over the landing
 * page. The script in app/layout.tsx starts it, and styles/motion.css moves it.
 */
export function LoadingIntro() {
  return (
    <div
      aria-hidden="true"
      className="loading-intro fixed inset-0 z-50 place-items-center overflow-hidden bg-background"
    >
      <div className="intro-dots absolute inset-0" />
      <div className="intro-sheet bg-paper-grid absolute inset-0 border border-primary/40 bg-card" />

      <div className="relative px-6 py-3 md:px-10 md:py-5">
        <p className="intro-name font-heading text-6xl font-bold tracking-tighter text-primary md:text-8xl">
          {profile.name}
        </p>
        <div className="intro-frame absolute inset-0 border-2 border-highlight">
          {corners.map((corner) => (
            <span
              key={corner}
              className={`absolute size-2 border-2 border-highlight bg-card ${corner}`}
            />
          ))}
        </div>
        <p className="intro-note type-label absolute top-full left-1/2 mt-4 -translate-x-1/2 bg-highlight px-2 py-1 whitespace-nowrap text-background">
          {profile.role}
        </p>
      </div>
    </div>
  );
}
