# Full archive redesign and Week 12-01 design

## Intent
Give the entire Web Programming course archive a consistent forest green `#1f3d2b`, sand beige `#e8dcc4`, and electric purple `#8b5cf6` visual identity, with the supplied Google and Instagram icons as subtle background marks. Improve the Monday Week 12-01 coursework using the user’s two references as learning-pattern examples, without copying their presentation.

## Scope
- The archive homepage, all weekly landing pages and coursework pages for Weeks 1–13, the Week 12 quiz/final-project materials, and the Capstone pages in this repository.
- Preserve each exercise’s content and its own instructional purpose; restyle surrounding page chrome and shared controls. Keep demos that intentionally teach visual colors visibly distinct where changing their output would erase the assignment result.
- Week 12-01 gets a revised, polished interface with both the existing shopping cart and an added counter-history lab.
- Add the supplied image icons as faint, purple-tinted background motifs across archive pages; ensure text remains readable and respect reduced-motion settings.

## Approaches
- **Retheme only shared navigation pages:** preserves standalone exercise examples but leaves much of the archive inconsistent.
- **Global theme layer (recommended):** establish shared color and typography tokens plus a consistent background treatment, then adapt self-contained pages that override the shared stylesheet. Preserves page content and makes the whole archive coherent. More careful review is needed because some coursework intentionally demonstrates contrasting colors.
- **Rebuild every page from a new template:** creates maximum uniformity but risks changing lesson examples and is unnecessary for visual consistency.

## Proposed design
- Keep the static HTML, CSS, and React 18 UMD/Babel architecture. Do not introduce shadcn, Tailwind, TypeScript, or extra runtime dependencies solely to use the pasted kinetic-grid component.
- Use a shared theme layer for navigation, page backgrounds, typography, cards, links, buttons, and focus states. Use the three requested palette colors; reserve purple for interactive emphasis and selected decorative details. Preserve local task-specific contrast illustrations when recoloring would undermine the lesson.
- Use transparent supplied logos as low-opacity purple-tinted background illustrations; keep them decorative and hidden from assistive technology.
- On Week 12-01, keep a React shopping cart with functional state updates, derived totals, and localStorage persistence; add a counter with increment/decrement/reset, last-five history, and Undo. Use an original campus-market layout and explanatory notes.
- Do not add checkout, login, tracking, API calls, or data submission.

## Visual outline
```text
Forest canvas · faint purple Google / Instagram marks
┌──────────────────────────────────────────────┐
│ Archive / Week navigation                    │
│ Page title and short course context          │
│ Sand panels · purple action controls         │
│ Existing coursework content, kept intact     │
└──────────────────────────────────────────────┘

Week 12-01: [Campus shop + cart] [Counter + history]
```

## Verification
Review representative pages from early HTML/CSS, JavaScript/API, React, Week 12, Week 13, and Capstone; check small-screen behavior, contrast/readability, and that all existing links work. Confirm the published pages after GitHub Pages deploys.

## Calls left to implementation
Exact sizing, placement and intensity of background marks; a shared theme layer for mixed legacy styles; retaining instructional color examples when a theme override would erase their purpose.
