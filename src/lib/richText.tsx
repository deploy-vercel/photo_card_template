import { Fragment, type CSSProperties } from "react";

export interface RichSegment {
  text: string;
  highlight: boolean;
}

const HIGHLIGHT_PATTERN = /\*([^*\n]+)\*/g;

/**
 * Splits text into plain / highlighted segments.
 * Highlight syntax: wrap words in single asterisks, e.g. "আমরা *উন্নয়ন* চাই".
 * The asterisks are only markers – every other character (including line
 * breaks and punctuation) is preserved exactly as typed.
 */
export function parseRichText(text: string): RichSegment[] {
  const segments: RichSegment[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(HIGHLIGHT_PATTERN)) {
    const start = match.index ?? 0;
    if (start > lastIndex) {
      segments.push({ text: text.slice(lastIndex, start), highlight: false });
    }
    segments.push({ text: match[1], highlight: true });
    lastIndex = start + match[0].length;
  }
  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), highlight: false });
  }
  return segments;
}

/** Removes highlight markers – used where styling is not wanted. */
export function plainText(text: string): string {
  return text.replace(HIGHLIGHT_PATTERN, "$1");
}

interface RichTextProps {
  text: string;
  highlightClassName?: string;
  highlightStyle?: CSSProperties;
}

export function RichText({
  text,
  highlightClassName,
  highlightStyle,
}: RichTextProps) {
  return (
    <>
      {parseRichText(text).map((segment, index) =>
        segment.highlight ? (
          <span
            key={index}
            className={highlightClassName}
            style={highlightStyle}
          >
            {segment.text}
          </span>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        ),
      )}
    </>
  );
}
