# Change log: Rutul's contributions

This file records every change Rutul Bhavsar made to the Hamilton Circular Hub site, line by line, so each one can be reviewed or undone on its own. The original site, design and content are the work of the site's owner. Code was drafted with help from Claude (Anthropic) and reviewed by Rutul.

Line numbers refer to the file **after** the change. "Original line" refers to the file before it.

Undo a single change by deleting the added lines (or restoring the "Before" text). Undo everything with `git checkout main`.

---

## Change set 1: Curbside sorting game and small fixes

Branch: `rutul/sorting-game` · Date: 2026-12-04

### Summary

| # | File | Lines | What | Why |
|---|------|-------|------|-----|
| 1 | `sorting-game.html` | 1 to 512 (new file) | Added the sorting game | New feature requested for the site |
| 2 | `index.html` | 7 to 8 | Added page description and tab icon | Better search results and link previews |
| 3 | `index.html` | 182 to 185 | Smooth scrolling and heading offset | Nav links hid section headings under the sticky header |
| 4 | `index.html` | 186 to 187 | Keyboard focus outline | Keyboard users could not see where they were |
| 5 | `index.html` | 188 to 195 | Style for the game iframe | Matches the existing `.map-frame` style |
| 6 | `index.html` | 196 to 199 | Phone adjustments | Taller header offset on phones, shorter map on small screens |
| 7 | `index.html` | 215 | "Sorting Game" nav link | Lets visitors find the game |
| 8 | `index.html` | 265 to 281 | Game section with iframe | Embeds the game, same pattern as the map |
| 9 | `index.html` | 327 (original 289) | Placeholder button made inert | It used to jump to the top of the page |
| 10 | `index.html` | 335 to 344 | Iframe auto height script | Game fits without an inner scrollbar |
| 11 | `hamilton_circular_map.html` | 119, 122 | Focus style on list cards | Keyboard users can see the selected card |
| 12 | `hamilton_circular_map.html` | 679 to 682 (original 678) | Scroll wheel zoom only after clicking the map | Scrolling the home page no longer zooms the map by accident |
| 13 | `hamilton_circular_map.html` | 789 to 790 | List cards focusable | Cards can be reached with Tab |
| 14 | `hamilton_circular_map.html` | 807 to 809 | Enter and Space open a card | Cards work without a mouse |

No colours, fonts or existing styles were changed.

---

### 1. `sorting-game.html` (new file, lines 1 to 512)

A self contained timed sorting game. It uses the site's palette and system font, and its bins follow hamilton.ca (two blue boxes, green bin, garbage, plus e-waste drop off). Item icons load from Twemoji on jsDelivr, with the device's own emoji as a fallback.

The game, its item list, levels and scoring are all set in the config block near the top of the script. Removing this file and changes 5, 7, 8 and 10 removes the game completely.

### 2. `index.html` lines 7 to 8 (added)

```html
<meta name="description" content="Hamilton's neighbourhood guide to sorting, repair, borrowing, refill and food rescue, with a map of local circular economy spots." />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>♻️</text></svg>" />
```

### 3. `index.html` lines 182 to 185 (added)

```css
/* Keep section headings visible below the sticky header when jumping from the nav */
html { scroll-behavior: smooth; }
section, main { scroll-margin-top: 72px; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
```

### 4. `index.html` lines 186 to 187 (added)

```css
/* Visible focus for keyboard users */
a:focus-visible, iframe:focus-visible { outline: 3px solid var(--green); outline-offset: 2px; border-radius: 4px; }
```

### 5. `index.html` lines 188 to 195 (added)

```css
.game-frame {
  width: 100%;
  height: 720px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: #fff;
  display: block;
}
```

### 6. `index.html` lines 196 to 199 (added)

```css
@media (max-width: 640px) {
  section, main { scroll-margin-top: 110px; }
  .map-frame { height: 560px; }
}
```

### 7. `index.html` line 215 (added)

```html
<a href="#sorting-game">Sorting Game</a>
```

### 8. `index.html` lines 265 to 281 (added, between the "Everyday" and "Map" sections)

```html
<section id="sorting-game">
  <div class="section-head">
    <h2>Curbside Sorting Game</h2>
    <p>
      Not sure what goes where? Race the clock to sort everyday items into Hamilton's blue boxes,
      green bin, garbage, and e-waste. Wrong answers come with a quick tip at the end.
    </p>
  </div>
  <iframe
    class="game-frame"
    id="gameFrame"
    src="sorting-game.html"
    title="Curbside Sorting Game"
    loading="lazy"
  ></iframe>
</section>
```

### 9. `index.html` line 327 (changed, original line 289)

Before:
```html
<a class="btn btn-primary" href="#top">Submission Form Coming Soon</a>
```
After:
```html
<span class="btn btn-primary" aria-disabled="true" style="cursor:default;">Submission Form Coming Soon</span>
```

### 10. `index.html` lines 335 to 344 (added, before `</body>`)

```html
<script>
  // Resize the game iframe to fit its content, so it never shows an inner scrollbar
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || d.type !== 'hch-sorting-game-height') return;
    const frame = document.getElementById('gameFrame');
    if (frame && e.source === frame.contentWindow) frame.style.height = Math.ceil(d.height) + 2 + 'px';
  });
</script>
```

### 11. `hamilton_circular_map.html` lines 119 and 122

Line 119 before:
```css
.asset-card:hover, .asset-card.active {
```
Line 119 after:
```css
.asset-card:hover, .asset-card.active, .asset-card:focus-visible {
```
Line 122 added:
```css
outline: none;
```

### 12. `hamilton_circular_map.html` lines 679 to 682 (changed, original line 678)

Before:
```js
const map = L.map('map').setView([43.245, -79.855], 12);
```
After:
```js
const map = L.map('map', { scrollWheelZoom: false }).setView([43.245, -79.855], 12);
// The map sits inside the hub page, so only zoom on scroll after someone clicks into it
map.on('click focus', () => map.scrollWheelZoom.enable());
map.on('mouseout blur', () => map.scrollWheelZoom.disable());
```

### 13. `hamilton_circular_map.html` lines 789 to 790 (added)

```js
card.tabIndex = 0;
card.setAttribute('role', 'button');
```

### 14. `hamilton_circular_map.html` lines 807 to 809 (added)

```js
card.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); card.click(); }
});
```

---

## Testing notes

Tested locally with `python3 -m http.server` at desktop (1280 px) and phone (390 px) widths: game start, sorting by keyboard and click, iframe resizing, nav jumps. Still to check on a real phone: drag and drop by touch, and the map once online.
