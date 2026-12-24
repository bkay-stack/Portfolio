"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** The section being read, or undefined when the page has none of them. */
function findCurrentSection(ids: string[]) {
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter((element) => element !== null && element.offsetParent !== null)
    .map((element) => ({
      id: element!.id,
      top: element!.getBoundingClientRect().top,
    }))
    .sort((a, b) => a.top - b.top);

  // The last section can be too short to ever reach the reading line.
  const atPageEnd =
    window.scrollY > 0 &&
    window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 2;
  if (atPageEnd) return sections.at(-1)?.id;

  const reached = sections.filter(
    (section) => section.top <= window.innerHeight * 0.4,
  );
  return (reached.at(-1) ?? sections[0])?.id;
}

/**
 * Follows the section being read. `ids` must be a stable array.
 * `goTo` picks a section at once and ignores the ones scrolled past on the way.
 */
export function useActiveSection(ids: string[], pathname: string) {
  const [activeId, setActiveId] = useState(ids[0]);
  const targetRef = useRef<string | null>(null);

  const goTo = useCallback((id: string) => {
    targetRef.current = id;
    setActiveId(id);
  }, []);

  useEffect(() => {
    function update() {
      if (targetRef.current) return;
      const current = findCurrentSection(ids);
      if (current) setActiveId(current);
    }
    // An interrupted scroll also ends, so only let go once it has arrived.
    function arrive() {
      if (targetRef.current === findCurrentSection(ids)) targetRef.current = null;
    }
    // The visitor took over the scrolling.
    function letGo() {
      targetRef.current = null;
    }

    update();
    const options = { passive: true };
    window.addEventListener("scroll", update, options);
    window.addEventListener("resize", update);
    document.addEventListener("scrollend", arrive);
    window.addEventListener("wheel", letGo, options);
    window.addEventListener("touchmove", letGo, options);
    window.addEventListener("keydown", letGo);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      document.removeEventListener("scrollend", arrive);
      window.removeEventListener("wheel", letGo);
      window.removeEventListener("touchmove", letGo);
      window.removeEventListener("keydown", letGo);
    };
  }, [ids, pathname]);

  return [activeId, goTo] as const;
}
