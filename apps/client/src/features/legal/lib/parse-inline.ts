export interface InlineSegment {
  text: string;
  strong: boolean;
}

const STRONG_MARKER = '**';
const STRONG_PATTERN = /(\*\*[^*]+\*\*)/g;

export function parseInline(text: string): InlineSegment[] {
  return text
    .split(STRONG_PATTERN)
    .filter((part) => part.length > 0)
    .map((part) =>
      part.startsWith(STRONG_MARKER) &&
      part.endsWith(STRONG_MARKER) &&
      part.length > STRONG_MARKER.length * 2
        ? { text: part.slice(STRONG_MARKER.length, -STRONG_MARKER.length), strong: true }
        : { text: part, strong: false },
    );
}
