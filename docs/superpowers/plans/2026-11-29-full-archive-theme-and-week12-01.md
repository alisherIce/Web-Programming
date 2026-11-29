# Full Archive Theme and Week 12-01 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the forest/sand/purple visual identity and supplied icon background throughout the course archive, and make Week 12-01 a polished original cart-and-counter React assignment.

**Architecture:** Add one shared archive theme stylesheet and transparent background icon assets, link it across all course pages, and scope overrides to archive chrome and panels while preserving lesson-specific demonstrations. Extend the existing React 18/Babel Week 12-01 page with a bounded counter-history lab alongside its stateful cart.

**Tech Stack:** Static HTML, CSS, React 18 UMD, Babel Standalone, existing GitHub Pages deployment.

**Spec:** `docs/superpowers/specs/2026-11-29-week12-01-and-archive-background-design.md`

## Global Constraints

- Use forest `#1f3d2b`, sand `#e8dcc4`, and electric purple `#8b5cf6` as the archive palette.
- Keep existing lesson text, destinations, and instructional purpose intact.
- Keep color-demonstration coursework visually distinct where recoloring would defeat the exercise.
- Keep the static HTML and React 18 setup; add no framework or runtime dependencies.
- Background icons are decorative, purple-tinted, low-opacity, and non-interactive.
- Week 12 cart state persists locally; no checkout, login, tracking, network requests, or form submission.

## Review Focus

- Pages with inline styles or `!important` rules must still receive the global theme; confirm representative standalone pages.
- Color/accessibility lessons must retain their intentional color demonstrations; verify the known Week 3 palette page and Week 4 dark-mode exercise.
- Small screens must keep background marks from obstructing text or controls; inspect narrow viewports if browser access allows.
- The counter history must never exceed five values; inspect displayed count after repeated increments and undo.
- Saved cart data may be invalid or unavailable; preserve the existing guarded localStorage behavior.

---

### Task 1: Add shared archive theme and icon assets

**Files:**
- Create: `assets/archive-background/instagram.png`
- Create: `assets/archive-background/google.png`
- Create: `assets/archive-theme.css`
- Modify: all 83 repository HTML pages to load the shared stylesheet; add `data-lesson-colors` to pages whose point is color/dark-mode demonstration as found during inventory.

**Interfaces:**
- Produces shared theme selectors for page background, text, navigation, links, action controls, panels, and two background icon marks.
- Theme asset URLs are rooted at `/Web-Programming/assets/archive-background/` for GitHub Pages.

- [ ] Copy the user-provided transparent logo images into the two asset paths, preserving alpha transparency.
- [ ] Add a shared theme stylesheet with the three color tokens, legible contrast, purple focus outlines/actions, low-opacity tinted icon background, and reduced-motion-safe behavior.
- [ ] Scope common overrides to navigation/page chrome/panels; use the opt-out marker for intentional color lessons.
- [ ] Add the stylesheet link to each HTML document, after existing styles where possible, retaining all other links and content.
- [ ] Inspect repository diff counts and sample pages from Weeks 1, 3, 8, 11, 12, 13, and Capstone.

### Task 2: Restyle modern page families

**Files:**
- Modify: `portfolio.css`
- Modify: `Week 12/week12.css`
- Modify: `Week 12/index.html`
- Modify: `Week 13/week13.css`
- Modify: `Week 13/index.html`
- Modify: `Week 13/week13-01-monday.html`
- Modify: `Capstone/styles.css`
- Modify: `Capstone/index.html`

**Interfaces:**
- Consumes: `assets/archive-theme.css` from Task 1.
- Keeps existing course-card and Capstone project links unchanged.

- [ ] Replace dark/gold/cyan page chrome colors with the approved three-color theme, without changing lesson content or project destinations.
- [ ] Ensure buttons, fields, focus states, cards, and footers remain readable and responsive.
- [ ] Keep colorful artifacts inside assignments only where they demonstrate a lesson result.

### Task 3: Expand Week 12-01 with counter history

**Files:**
- Modify: `Week 12/Week-12-01-useState.html`
- Modify: `Week 12/useState-cart.js`
- Modify: `Week 12/week12.css`

**Interfaces:**
- Cart continues to use `localStorage` key `alisher-week12-cart`.
- Counter state is a number; history is the latest five values, initialized with `[0]`.
- Counter actions are increment, decrement, reset, and undo.

- [ ] Add a distinct counter-history panel next to the shopping cart with current value, four controls, and recent-value history.
- [ ] Use functional state updates and ensure Undo restores the preceding count, including after decrement and reset.
- [ ] Keep the cart’s derived total, add/remove quantities, empty feedback, reset action, and persistence behavior.
- [ ] Add a short lesson note explaining `useState`, derived values, and bounded history in original wording.

### Task 4: Review and publish

**Files:**
- Review: all changed files from Tasks 1–3.

- [ ] Check whitespace/conflict markers and parse representative HTML documents without adding test suites.
- [ ] Inspect representative live pages across early lessons, visual-color exercises, Week 12, Week 13, and Capstone after deployment.
- [ ] Commit the cohesive change and push to `main`.
- [ ] Wait for the GitHub Pages workflow to complete, then confirm the archive and Week 12-01 pages serve updated CSS, assets, and assignment content.
