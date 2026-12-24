import { Fragment, type CSSProperties } from "react";

import type { Headline as HeadlineText } from "@/types";

/** The words of a page's headline, which rise in one by one on arrival. */
export function Headline({
  lead,
  emphasis,
  end = ".",
}: HeadlineText & { end?: string }) {
  const leadWords = lead.split(" ");
  const emphasisWords = emphasis.split(" ");
  const words = [...leadWords, ...emphasisWords];

  return words.map((word, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span
        className="rise-word"
        style={{ "--word": index } as CSSProperties}
      >
        {index < leadWords.length ? (
          word
        ) : (
          <span className="text-primary">{word}</span>
        )}
        {index === words.length - 1 && end}
      </span>
    </Fragment>
  ));
}
