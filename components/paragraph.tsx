"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type ParagraphProps = {
  text: string;
  className?: string;
  /** Milliseconds to wait on arrival, so the headline goes first. */
  delay?: number;
};

/**
 * Text that rises in word by word, on arrival or when it is scrolled to.
 * Without JavaScript, or with reduced motion, it is simply there.
 */
export function Paragraph({ text, className, delay = 250 }: ParagraphProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const paragraph = ref.current;
    if (!paragraph) return;
    // Text already on screen has its entrance, so only text below it waits.
    if (paragraph.getBoundingClientRect().top < window.innerHeight) return;

    paragraph.dataset.rise = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      paragraph.dataset.rise = "go";
      observer.disconnect();
    });
    observer.observe(paragraph);
    return () => {
      observer.disconnect();
      delete paragraph.dataset.rise;
    };
  }, []);

  // Long text shares the same time between more words, so nobody waits for it.
  const step = Math.min(30, 450 / words.length);

  return (
    <p
      ref={ref}
      className={cn("rise-paragraph", className)}
      style={
        {
          "--rise-start": `${delay}ms`,
          "--rise-step": `${step.toFixed(1)}ms`,
        } as CSSProperties
      }
    >
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && " "}
          <span
            className="rise-word"
            style={{ "--word": index } as CSSProperties}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </p>
  );
}
