// Site-styled dropdown lists. Browsers draw a <select>'s open list with the
// desktop theme (on Linux, the GTK or Breeze colours), which clashes with the
// site. This replaces only that open list with one styled like the nav menu.
// The <select> itself stays in the page, visible and focused, and keeps the
// value: choosing an item sets it and fires "change", so page scripts, saved
// data and forms work as before. One delegated listener covers every select,
// including ones a page adds later.
//
// Phones and tablets keep the native picker, which suits touch better.
// Keyboard: Space, Enter, Alt+Down, F4 or the arrow keys open the list; arrows,
// Home, End, Page Up/Down and typing move through it; Enter or Space chooses;
// Escape closes. Requires shared/tokens.css for the .dd-* styles.
(() => {
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let list = null; // the open list element, if any
  let owner = null; // the select it belongs to
  let items = []; // [{ el, option }]
  let active = -1;
  let typed = '';
  let typedAt = 0;

  const usable = (s) =>
    s instanceof window.HTMLSelectElement &&
    !s.multiple &&
    s.size <= 1 &&
    !s.disabled;

  function label(s) {
    if (s.getAttribute('aria-label')) return s.getAttribute('aria-label');
    const l = s.labels && s.labels[0];
    return l ? l.textContent.trim() : '';
  }

  function addItem(option, parent) {
    if (option.hidden) return;
    const el = document.createElement('div');
    el.className = 'dd-item';
    el.id = 'dd-item-' + items.length;
    el.setAttribute('role', 'option');
    el.textContent = option.text;
    if (option.disabled) el.setAttribute('aria-disabled', 'true');
    if (option.selected) el.setAttribute('aria-selected', 'true');
    parent.appendChild(el);
    items.push({ el, option });
  }

  function build(s) {
    list = document.createElement('div');
    list.className = 'dd-list';
    list.id = 'dd-list';
    list.setAttribute('role', 'listbox');
    list.setAttribute('tabindex', '-1');
    list.setAttribute('aria-label', label(s));
    items = [];
    for (const child of s.children) {
      if (child instanceof window.HTMLOptGroupElement) {
        const group = document.createElement('div');
        group.className = 'dd-group';
        group.setAttribute('role', 'group');
        const head = document.createElement('div');
        head.className = 'dd-group-label';
        head.textContent = child.label;
        head.id = 'dd-group-' + list.children.length;
        group.setAttribute('aria-labelledby', head.id);
        group.appendChild(head);
        for (const o of child.children) addItem(o, group);
        list.appendChild(group);
      } else if (child instanceof window.HTMLOptionElement) {
        addItem(child, list);
      }
    }
  }

  // Below the select when it fits, otherwise above, never off screen.
  function place() {
    const r = owner.getBoundingClientRect();
    const gap = 6;
    const margin = 8;
    const below = window.innerHeight - r.bottom - gap - margin;
    const above = r.top - gap - margin;
    list.style.minWidth = r.width + 'px';
    list.style.maxWidth =
      Math.max(r.width, Math.min(440, window.innerWidth - 2 * margin)) + 'px';
    const want = Math.min(list.scrollHeight, 360);
    const up = below < want && above > below;
    list.style.maxHeight =
      Math.max(120, Math.min(360, up ? above : below)) + 'px';
    const h = list.offsetHeight;
    const w = list.offsetWidth;
    list.style.top = (up ? r.top - gap - h : r.bottom + gap) + 'px';
    list.style.left =
      Math.max(margin, Math.min(r.left, window.innerWidth - margin - w)) + 'px';
  }

  function setActive(i) {
    if (active >= 0 && items[active])
      items[active].el.classList.remove('active');
    active = i;
    if (i < 0 || !items[i]) {
      list.removeAttribute('aria-activedescendant');
      return;
    }
    items[i].el.classList.add('active');
    list.setAttribute('aria-activedescendant', items[i].el.id);
    items[i].el.scrollIntoView({ block: 'nearest' });
  }

  // Next enabled item from `from`, stepping by `step`; stays put at the ends.
  function step(from, by) {
    let i = from;
    for (let n = 0; n < items.length; n++) {
      const next = i + by;
      if (next < 0 || next >= items.length) break;
      i = next;
      if (!items[i].option.disabled) return i;
    }
    return items[from] && !items[from].option.disabled ? from : -1;
  }

  function open(s) {
    if (list) close(false);
    owner = s;
    build(s);
    document.body.appendChild(list);
    place();
    s.setAttribute('aria-expanded', 'true');
    s.setAttribute('aria-controls', list.id);
    const sel = items.findIndex((it) => it.option.selected);
    setActive(sel >= 0 ? sel : step(-1, 1));
    list.focus({ preventScroll: true });
  }

  function close(refocus = true) {
    if (!list) return;
    // Clear state before removing: Chromium fires focusout during remove(),
    // and that handler must find the list already closed.
    const s = owner;
    const el = list;
    list = null;
    owner = null;
    items = [];
    active = -1;
    el.remove();
    s.setAttribute('aria-expanded', 'false');
    s.removeAttribute('aria-controls');
    if (refocus) s.focus({ preventScroll: true });
  }

  function choose(i) {
    const it = items[i];
    if (!it || it.option.disabled) return;
    const s = owner;
    const changed = s.value !== it.option.value || !it.option.selected;
    close();
    if (changed) {
      it.option.selected = true;
      s.dispatchEvent(new window.Event('input', { bubbles: true }));
      s.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
  }

  function typeAhead(ch) {
    const now = Date.now();
    typed = now - typedAt > 600 ? ch : typed + ch;
    typedAt = now;
    const q = typed.toLowerCase();
    const start = typed.length === 1 ? active + 1 : Math.max(active, 0);
    for (let n = 0; n < items.length; n++) {
      const i = (start + n) % items.length;
      const it = items[i];
      if (
        !it.option.disabled &&
        it.option.text.trim().toLowerCase().startsWith(q)
      ) {
        setActive(i);
        return;
      }
    }
  }

  // A press on a select opens the site list instead of the native one.
  document.addEventListener('mousedown', (e) => {
    const s = e.target.closest ? e.target.closest('select') : null;
    if (list && !list.contains(e.target) && s !== owner) close(false);
    if (e.button !== 0 || !usable(s)) return;
    e.preventDefault();
    if (s === owner) {
      close();
      return;
    }
    s.focus({ preventScroll: true });
    open(s);
  });

  document.addEventListener('keydown', (e) => {
    if (list && e.target === list) {
      const page = 10;
      switch (e.key) {
        case 'ArrowDown':
          setActive(step(active, 1));
          break;
        case 'ArrowUp':
          if (e.altKey) choose(active);
          else setActive(step(active, -1));
          break;
        case 'Home':
          setActive(step(-1, 1));
          break;
        case 'End':
          setActive(step(items.length, -1));
          break;
        case 'PageDown':
          setActive(step(Math.min(active + page - 1, items.length - 1), 1));
          break;
        case 'PageUp':
          setActive(step(Math.max(active - page + 1, 0), -1));
          break;
        case 'Enter':
          choose(active);
          break;
        case ' ':
          if (typed && Date.now() - typedAt < 600) typeAhead(' ');
          else choose(active);
          break;
        case 'Escape':
          close();
          break;
        case 'Tab':
          // Close and let Tab move on from the select, as a native list does.
          close();
          return;
        default:
          if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
            typeAhead(e.key);
            break;
          }
          return;
      }
      e.preventDefault();
      return;
    }
    const s = e.target;
    if (!usable(s)) return;
    const opens =
      e.key === ' ' ||
      e.key === 'Enter' ||
      e.key === 'F4' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowUp';
    if (!opens || e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    open(s);
  });

  document.addEventListener('mousemove', (e) => {
    if (!list) return;
    const el = e.target.closest ? e.target.closest('.dd-item') : null;
    if (!el || !list.contains(el)) return;
    const i = items.findIndex((it) => it.el === el);
    if (i !== active && !items[i].option.disabled) setActive(i);
  });

  document.addEventListener('click', (e) => {
    if (!list) return;
    const el = e.target.closest ? e.target.closest('.dd-item') : null;
    if (el && list.contains(el)) choose(items.findIndex((it) => it.el === el));
  });

  // Moving focus elsewhere, scrolling the page or resizing closes the list.
  document.addEventListener('focusout', (e) => {
    if (!list || e.target !== list) return;
    const to = e.relatedTarget;
    if (to !== owner && !(to && list.contains(to))) close(false);
  });
  window.addEventListener(
    'scroll',
    (e) => {
      if (list && !(e.target instanceof window.Node && list.contains(e.target)))
        close(false);
    },
    true,
  );
  window.addEventListener('resize', () => close(false));
})();
