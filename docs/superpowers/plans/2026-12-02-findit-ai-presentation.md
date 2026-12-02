# FindIt AI Course Presentation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a polished FindIt AI project presentation to the Web Programming Course Archive and link it from the archive home page.

**Architecture:** A static, responsive page at `presentation/index.html` will use a page-local stylesheet plus the archive's existing stylesheet and theme behavior. It will show a live interactive preview from the FindIt AI site, present the project story and technical facts, and link to the live app and source repository. The archive home page gets one new presentation row.

**Tech Stack:** HTML5, CSS3, existing `portfolio.css` and `theme.js`, static GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-02-findit-ai-presentation-design.md`

## Global Constraints

- Preserve all existing Course Archive routes and theme behavior.
- Keep the presentation under `/presentation/` and make links work from that base path.
- Describe matching as a deterministic heuristic, not machine learning, visual AI, or proof of ownership.
- Do not invent metrics, testimonials, team roles, media assets, or project status.
- Add no runtime dependencies or changes to the FindIt AI application.

## Review Focus

- From `/presentation/`, links to the live app, repository, and archive must resolve to their exact destinations.
- The live app iframe must have a descriptive title and an ordinary link fallback if embedding is blocked.
- Heuristic and privacy copy must match the source README and app behavior.
- The inherited theme toggle must keep text legible in both themes.
- Navigation and calls to action must remain usable by keyboard and on narrow screens.

---

### Task 1: Build and integrate the presentation page

**Files:**
- Create: `presentation/index.html`
- Create: `presentation/presentation.css`
- Modify: `index.html`
- Create: `docs/superpowers/specs/2026-12-02-findit-ai-presentation-design.md`
- Create: `docs/superpowers/plans/2026-12-02-findit-ai-presentation.md`

**Interfaces:**
- Consumes: archive styles and theme at `../portfolio.css` and `../theme.js`; FindIt AI live site and README.
- Produces: a static `/presentation/` route and an archive row linking to `presentation/index.html`.

- [x] **Step 1: Use the real FindIt AI interface**

Embed the live app at `https://alisherice.github.io/FindIt-AI/#discover` in a titled, responsive iframe with a full-demo link. The local screenshot capture utility was unavailable, so keep the preview interactive instead of adding a fabricated image.

- [x] **Step 2: Create the semantic presentation page**

Add the project hero, product/problem overview, report-to-handoff flow, implemented features, matching explanation and limitation, stack/privacy summary, and live-app/repository/archive links. Reuse the archive's typography and palette; keep factual language aligned with the project README.

- [x] **Step 3: Add responsive page styling**

Create scoped styles in `presentation/presentation.css`; support the inherited dark/light theme, visible focus, reduced motion, and narrow viewports without changing shared archive CSS.

- [x] **Step 4: Link from the Course Archive**

Add one accessible archive row for “FindIt AI — Project Presentation” linking to `presentation/index.html`; retain the existing capstone and week links.

- [x] **Step 5: Review the finished route**

Open the local page and review its content, desktop and narrow layouts, theme contrast, iframe title and fallback link, and the demo/source/archive destinations. Fix any broken relative paths before publishing.

- [ ] **Step 6: Publish and confirm the page**

Commit the page, archive link, and design/plan docs to the Course Archive repository's `main` branch, push the requested changes, then confirm the deployed `/Web-Programming/presentation/` page loads.
