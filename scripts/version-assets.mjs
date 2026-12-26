// Adds ?v=<content hash> to every shared/ and pages/ script and stylesheet link in the
// built HTML. GitHub Pages lets browsers reuse those files without asking for ten
// minutes, so after a deploy a new page could run with an old script. A changed file
// now has a new address, and an unchanged one keeps its cached copy.
// astro.config.mjs runs this at the end of every build.

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// `read` takes a path such as "shared/nav.js" and returns the file's content.
export function versionAssets(html, base, read) {
  const prefix = base.replace(/\/?$/, '/');
  return html.replace(
    /\b(src|href)="([^"?#]+\.(?:js|css))"/g,
    (link, attr, url) => {
      const path = url.startsWith(prefix) ? url.slice(prefix.length) : '';
      if (!/^(shared|pages)\//.test(path)) return link;
      const hash = createHash('sha256').update(read(path)).digest('hex');
      return `${attr}="${url}?v=${hash.slice(0, 10)}"`;
    },
  );
}

export function versionBuild(dir, base) {
  // A link to a file that doesn't exist throws here and fails the build.
  const read = (path) => readFileSync(join(dir, path));
  for (const file of readdirSync(dir, { recursive: true })) {
    if (!file.endsWith('.html')) continue;
    const full = join(dir, file);
    writeFileSync(full, versionAssets(readFileSync(full, 'utf8'), base, read));
  }
}
