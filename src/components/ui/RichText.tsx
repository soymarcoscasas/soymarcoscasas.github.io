import { Fragment } from "react";
import { parseEmphasis } from "@/lib/utils";

export function RichText({ text }: { text: string }) {
  return parseEmphasis(text).map((segment, i) =>
    segment.emphasis ? (
      <em key={i} className="text-foreground">
        {segment.text}
      </em>
    ) : (
      <Fragment key={i}>{segment.text}</Fragment>
    ),
  );
}
