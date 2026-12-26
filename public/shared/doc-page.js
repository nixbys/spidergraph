// Shared behavior for the markdown-rendering pages (playbook/, runbooks/, report/).
//
// 2026-08-05 Astro migration: markdown now compiles to HTML at BUILD time (see
// src/pages/playbook/index.astro / report/index.astro, which import `marked` as an npm
// dependency and render server-side) instead of being fetched and parsed client-side.
// That means the "must be served over HTTP, not opened as a file://" caveat this file used
// to guard against no longer applies: #content already has its final HTML when this script
// runs. This file now only builds the section-jump dropdown and wires the scroll-to-top
// button; it no longer fetches or calls marked.parse() itself.
(function () {
  // The runbooks moved to their own page (#53); old playbook/#runbook-… links are
  // forwarded here, not in an inline script, which the CSP (script-src 'self') blocks.
  if (
    /\/playbook\/?$/.test(location.pathname) &&
    /^#runbook-/.test(location.hash)
  ) {
    location.replace(
      location.pathname.replace(/playbook\/?$/, 'runbooks/') + location.hash,
    );
    return;
  }

  function slugify(text) {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  function buildSectionJump() {
    // h3s get ids too, so each runbook can be linked (runbooks/#runbook-h-…).
    const headings = document.querySelectorAll(
      '#content h1, #content h2, #content h3',
    );
    const seen = {};
    const jumpSel = document.getElementById('sectionJump');
    // Runbook headings are h3s, so they get their own group in the menu rather than
    // being left out like the other h3s.
    let runbooks = null;
    headings.forEach((h) => {
      let slug = slugify(h.textContent) || 'section';
      if (seen[slug] !== undefined) {
        seen[slug]++;
        slug = `${slug}-${seen[slug]}`;
      } else {
        seen[slug] = 0;
      }
      h.id = slug;
      const isRunbook = h.tagName === 'H3' && /^Runbook /.test(h.textContent);
      if (h.tagName !== 'H2' && !isRunbook) return;
      const opt = document.createElement('option');
      opt.value = '#' + slug;
      if (isRunbook) {
        if (!runbooks) {
          runbooks = document.createElement('optgroup');
          runbooks.label = 'Incident runbooks';
        }
        // "Runbook H: Stuck Account (…)" → "H: Stuck Account" keeps the menu narrow.
        opt.textContent = h.textContent
          .replace(/^Runbook /, '')
          .replace(/\s*\(.*$/, '');
        runbooks.appendChild(opt);
      } else {
        opt.textContent = h.textContent;
        jumpSel.appendChild(opt);
      }
    });
    if (runbooks) jumpSel.appendChild(runbooks);
    jumpSel.addEventListener('change', () => {
      if (!jumpSel.value) return;
      // getElementById, not querySelector: Playbook ids start with a digit
      // ("4-operating-systems-endpoint"), which is not a valid CSS selector.
      const target = document.getElementById(jumpSel.value.slice(1));
      if (target)
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
            .matches
            ? 'auto'
            : 'smooth',
          block: 'start',
        });
      jumpSel.value = '';
    });
    // The ids only exist now, after the browser's own jump to the URL's #fragment
    // already failed, so a shared link to a runbook or section needs this.
    if (location.hash) {
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        /* malformed escape: try the raw text */
      }
      let target = document.getElementById(id);
      // The Playbook's sections were renumbered from 1 (Threat Modeling was 0), so
      // an older link such as #3-operating-systems-endpoint finds the heading of
      // the same name under its new number.
      if (!target && /^\d+-/.test(id)) {
        const name = id.replace(/^\d+-/, '');
        target =
          [...document.querySelectorAll('#content h2[id]')].find(
            (h) => h.id.replace(/^\d+-/, '') === name,
          ) || null;
        if (target) window.history.replaceState(null, '', '#' + target.id);
      }
      if (target) target.scrollIntoView({ block: 'start' });
    }
  }

  buildSectionJump();

  const scrollBtn = document.getElementById('scrollTopBtn');
  window.addEventListener(
    'scroll',
    () => {
      scrollBtn.classList.toggle('visible', window.scrollY > 400);
    },
    { passive: true },
  );
  scrollBtn.addEventListener('click', () =>
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    }),
  );
})();
