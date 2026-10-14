export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

export interface TextSegment {
  text: string;
  emphasis: boolean;
}

export function parseEmphasis(text: string): TextSegment[] {
  return text
    .split("*")
    .map((part, i) => ({ text: part, emphasis: i % 2 === 1 }))
    .filter((segment) => segment.text !== "");
}
