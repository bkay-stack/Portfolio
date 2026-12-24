"use client";

import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

export function ThemeToggle({ className }: { className?: string }) {
  return (
    <Button
      variant="outline"
      size="icon"
      aria-label="Switch between light and dark"
      onClick={toggleTheme}
      className={cn(
        "press-ink relative rounded-full border-ink [--ink-depth:0px] bg-card dark:border-ink dark:bg-card",
        className,
      )}
    >
      <Moon aria-hidden="true" className="theme-icon theme-icon-moon" />
      <Sun aria-hidden="true" className="theme-icon theme-icon-sun" />
    </Button>
  );
}
