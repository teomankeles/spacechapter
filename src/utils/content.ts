/**
 * Compute estimated reading time from raw Markdown/MDX source text.
 * Strips frontmatter, MDX imports/JSX tags, and fenced code markers so
 * technical prose + equations estimate cleanly at ~200 words per minute.
 */
export function getReadingTime(body: string | undefined): string {
  if (!body) return '1 min read';

  const stripped = body
    .replace(/^import\s+.*$/gm, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, (block) => {
      // Count code tokens lightly at half weight relative to prose
      const codeWords = block.replace(/```[^\n]*\n?/g, '').trim().split(/\s+/).filter(Boolean).length;
      return ' word '.repeat(Math.ceil(codeWords * 0.4));
    })
    .replace(/\$\$[\s\S]*?\$\$/g, ' equation ')
    .replace(/\$[^$\n]+\$/g, ' expr ')
    .replace(/[#*_`~>\[\]()!|]/g, ' ');

  const words = stripped.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}

/**
 * Format a Date object as UTC YYYY-MM-DD so static builds never shift dates by timezone.
 */
export function formatDateISO(date: Date): string {
  return date.toISOString().slice(0, 10);
}
