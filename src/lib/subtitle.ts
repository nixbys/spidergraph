// The Playbook and the Report open with "# Title" then a "### Subtitle" line. Rendered
// as-is, that subtitle is an h3 straight after the h1, which skips a heading level for
// screen-reader navigation. This turns that one heading into a styled paragraph at
// build time, so the Markdown files still read naturally on GitHub.

export function subtitleAfterTitle(html: string): string {
  return html.replace(
    /(<\/h1>\s*)<h3[^>]*>([\s\S]*?)<\/h3>/,
    '$1<p class="doc-subtitle">$2</p>',
  );
}
