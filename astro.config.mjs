import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { versionBuild } from './scripts/version-assets.mjs';

const base = '/spidergraph';

// Deployed to GitHub Pages as a project site: https://nixbys.github.io/spidergraph/
// `base` is why every internal link in src/ uses `${import.meta.env.BASE_URL}...`
// instead of hand-tracked `../` chains. If this ever moves to a custom domain serving from the root, this is the one line that needs
// to change (base would become '/' or be removed).
export default defineConfig({
  site: 'https://nixbys.github.io',
  base,
  trailingSlash: 'always',
  outDir: './dist',
  build: {
    format: 'directory',
  },
  integrations: [
    {
      name: 'version-assets',
      hooks: {
        'astro:build:done': ({ dir }) => versionBuild(fileURLToPath(dir), base),
      },
    },
  ],
});
