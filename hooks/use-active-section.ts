"use client";

import { useEffect, useState } from "react";

/**
 * Returns the id of the section being read. `ids` must be a stable array.
 * It measures again when `pathname` changes, since the sections do too.
 */
export function useActiveSection(ids: string[], pathname: string) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    function update() {
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter((element) => element !== null)
        .map((element) => ({
          id: element.id,
          top: element.getBoundingClientRect().top,
        }))
        .sort((a, b) => a.top - b.top);
      if (sections.length === 0) return;

      // The last section can be too short to ever reach the reading line.
      const atPageEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2;
      const reached = sections.filter(
        (section) => section.top <= window.innerHeight * 0.4,
      );
      const current = atPageEnd
        ? sections[sections.length - 1]
        : (reached[reached.length - 1] ?? sections[0]);
      setActiveId(current.id);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids, pathname]);

  return activeId;
}
