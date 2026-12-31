/* Shared behaviour for every page (playground).
   Tab row: when the tabs don't all fit (mostly on phones), show a fade and an arrow on the side
   that has more tabs, and scroll the current page's tab into view. */
(function () {
  const tabs = document.querySelector('.tabs');
  if (!tabs) return;

  // Wrap the tab row so the fades and arrows can sit on top of it without scrolling with it
  const wrap = document.createElement('div');
  wrap.className = 'tabs-wrap';
  tabs.parentNode.insertBefore(wrap, tabs);
  wrap.appendChild(tabs);

  const chevron = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const prev = document.createElement('button');
  prev.type = 'button';
  prev.className = 'tabs-more prev';
  prev.tabIndex = -1; // tabs are already reachable with the keyboard; this is a touch shortcut
  prev.setAttribute('aria-hidden', 'true');
  prev.innerHTML = chevron('M15 5l-7 7 7 7');
  const next = prev.cloneNode(false);
  next.className = 'tabs-more next';
  next.innerHTML = chevron('M9 5l7 7-7 7');
  wrap.append(prev, next);

  function update() {
    const max = tabs.scrollWidth - tabs.clientWidth;
    wrap.classList.toggle('can-left', tabs.scrollLeft > 4);
    wrap.classList.toggle('can-right', tabs.scrollLeft < max - 4);
  }
  const step = dir => tabs.scrollBy({ left: dir * tabs.clientWidth * 0.6, behavior: 'smooth' });
  prev.addEventListener('click', () => step(-1));
  next.addEventListener('click', () => step(1));
  tabs.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);

  // Bring the current page's tab into view (centred) without moving the page itself
  const current = tabs.querySelector('[aria-current="page"]');
  if (current) tabs.scrollLeft = current.offsetLeft - (tabs.clientWidth - current.offsetWidth) / 2;
  update();
})();

/* Dropdown tabs (Sorting, Community): click or tap to open, click a page to go there.
   Closes on a second click, a click elsewhere, Escape, or when keyboard focus leaves the menu. */
(function () {
  const toggles = Array.from(document.querySelectorAll('.tab-toggle'));
  if (!toggles.length) return;
  const menuOf = t => document.getElementById(t.getAttribute('aria-controls'));

  function closeAll(except) {
    toggles.forEach(t => {
      if (t === except) return;
      t.setAttribute('aria-expanded', 'false');
      menuOf(t).hidden = true;
    });
  }

  toggles.forEach(t => {
    t.addEventListener('click', () => {
      const open = t.getAttribute('aria-expanded') === 'true';
      closeAll(t);
      t.setAttribute('aria-expanded', String(!open));
      menuOf(t).hidden = open;
    });
    t.parentElement.addEventListener('focusout', e => {
      if (e.relatedTarget && !t.parentElement.contains(e.relatedTarget)) closeAll();
    });
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.nav-group')) closeAll();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = toggles.find(t => t.getAttribute('aria-expanded') === 'true');
    if (open) { closeAll(); open.focus(); }
  });
})();
