// Adds "Sources last checked" under each `## ` section (or `### `, via `level`) of a content file, at build
// time: the oldest `verified` date (src/content/sources.json) among the URLs that
// section cites. The oldest one, because a section is only as current as its least
// recently checked source. Sections that cite nothing get no line.

interface Source {
  url: string;
  verified?: string | null;
}

export function annotateVerified(
  md: string,
  sources: { sources: Source[] },
  level = '## ',
): string {
  const dates = new Map(sources.sources.map((s) => [s.url, s.verified]));
  return md
    .split(new RegExp(`^(?=${level})`, 'm'))
    .map((section) => {
      if (!section.startsWith(level)) return section;
      const urls = [
        ...section.matchAll(
          /\]\((https?:\/\/[^)\s]+)\)|href="(https?:\/\/[^"]+)"/g,
        ),
      ].map((m) => m[1] || m[2]);
      const checked = urls
        .map((u) => dates.get(u))
        .filter((d): d is string => !!d)
        .sort();
      if (!checked.length) return section;
      const nl = section.indexOf('\n');
      const line = `\n<p class="verified-line">Sources last checked: ${checked[0]} (oldest of ${new Set(urls).size})</p>\n`;
      return section.slice(0, nl + 1) + line + section.slice(nl + 1);
    })
    .join('');
}
