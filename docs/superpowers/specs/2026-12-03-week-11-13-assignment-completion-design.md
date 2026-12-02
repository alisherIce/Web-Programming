# Week 11–13 Assignment Completion Design

## Intent

Complete the missing and partial Week 11–13 coursework in Alisher's Web Programming archive, following the task coverage visible in Kahlen's public course repository while keeping the implementation original and consistent with Alisher's current site. The professor specifically called out missing Week 11_2, latitude/longitude options in Week 12_2, and missing work across Weeks 12_1, 12_2, and 13_1.

## Professor feedback

The implementation must address this feedback supplied by Alisher:

> “https://alisherice.github.io/Web-Programming/Week%2012/Week-12-02-useEffect.html is supposed to have longitude and latitude options. Also, week 11_2 is missing. Weeks 12_1, 12_2, and 13_1 need to be completed; they lack some required tasks.”

This feedback is the top-level acceptance checklist: add latitude and longitude options to Week 12_2, add Week 11_2, and complete the required tasks in Weeks 12_1, 12_2, and 13_1. The supplied Kahlen repository is used to identify the missing task coverage.

## What exists now

- Week 11 has a Week 11_1 page covering React components and props, but no Week 11_2 page or archive link.
- Week 12_1 has an interactive shopping cart with `useState`, derived totals, and `localStorage`; it does not include the reference's counter history/undo challenge or three state exercises.
- Week 12_2 has a city-search weather dashboard with loading/error states and abort cleanup. It obtains coordinates from geocoding internally, but has no coordinate entry controls, geolocation control, GitHub lookup challenge, or three effect exercises.
- Week 13_1 has a student profile editor and a multi-step registration flow. It lacks the reference's course evaluation form, contact form exercise, and three form practice exercises.
- Existing pages are static HTML using React 18 and Babel CDN scripts, plus shared course site styles. Preserve this lightweight publishing model.

## Reference and requirements

Use Kahlen's public repository as a checklist for the assignment parts and exercise topics:

- <https://github.com/kahlen2008/webprogramming/tree/main/week%2011/week%2011_2>
- <https://github.com/kahlen2008/webprogramming/tree/main/week%2012/week%2012_1>
- <https://github.com/kahlen2008/webprogramming/tree/main/week%2012/week%2012_2>
- <https://github.com/kahlen2008/webprogramming/tree/main/week%2013/week%2013_1>

The repository's pages describe these targets:

- **Week 11_2:** Vite setup and eight React props/state exercises: StudentCard props, session counter, controlled display name, immutable reading list, accessible hint toggle, assignment tracker with status filtering, object state form, and a note saved with `useEffect`.
- **Week 12_1:** shopping cart; counter with five-value history and undo; show/hide details, add/remove tasks, and lifted score state.
- **Week 12_2:** weather by city or latitude/longitude, current temperature/wind/description, loading/errors, stale-request cancellation, and geolocation; GitHub user lookup with debounce and abort; title sync, one-time user fetch, and stopwatch cleanup.
- **Week 13_1:** profile editor, four-step registration with per-step validation and review, course evaluation form with 14 rating statements, difficulty/pace/study-time questions, recommendation, 12 weekly topic choices, and four 300-character comment fields; portfolio contact form; live bio count; validated contact form; and skill picker capped at three selections.

The user's existing Week 13 profile editor validates a 10-digit ID and preloads Alisher's 10-digit ID; the reference says nine digits. Proposed compatibility choice: accept 9 or 10 digits so the reference's nine-digit exercise and Alisher's existing profile both remain usable. Do not change the saved student identity.

## Approaches considered

1. **Focused instructor fixes:** add coordinate input, create Week 11_2, and patch only explicitly mentioned gaps. This is smaller, but would omit most task coverage shown in the supplied graded reference.
2. **Complete assignment suite in the existing site (recommended):** keep Alisher's current pages and visual system, add the missing assignment and practice components, and complete each week against the reference checklist. This best matches the user's request to make the weekly work complete.
3. **Copy the reference structure and pages:** reproduce Kahlen's multi-page layout and implementation. This would create a larger redesign and duplicate another student's work; it does not fit the user's request for their own archive.

Selected: Approach 2, as requested by the user. Implement original components and wording. Keep the archive's current visual language and static React/CDN approach.

## Proposed changes

### Week 11_2

- Add a clearly titled Week 11_2 React Props & State Practice page and link it from the Week 11 index and archive.
- Include all eight reference exercise topics as live, independently usable demos with short explanations and code examples.
- Personalize student-specific content only to Alisher; use synthetic/sample data for any other displayed records.

### Week 12_1

- Keep the existing cart and its persistence behavior.
- Add a counter with increment/decrement/reset, a five-entry history, and undo.
- Add the three reference practice tasks: detail toggle, immutable add/remove task list, and parent-owned two-player score board.
- Link the added sections from the Week 12 index and make assignment expectations visible in the archive.

### Week 12_2

- Add a mode for explicit latitude and longitude input with numeric range validation, and preserve city search.
- Add a user-triggered geolocation option (no location prompt until the user clicks it). Keep loading, error, cleanup, and current weather fields. Ensure either input path triggers the same fetch flow.
- Add GitHub user lookup with debounce, loading/not-found states, and cancellation of stale requests.
- Add title-sync, one-time user-fetch, and stopwatch cleanup practice demos.
- Clearly describe the needed internet access for Open-Meteo and GitHub APIs.

### Week 13_1

- Keep the existing profile editor and multi-step registration flow, correcting any gaps against the reference checklist.
- Add course-evaluation form coverage, including required responses, rating, topic/feedback fields, and live character counts.
- Add the three reference practice tasks: capped bio field, validated contact form, and skill picker capped at three.
- Add a contact-form example to the portfolio, but do not transmit form content to an external service without a configured endpoint and explicit user approval. Demo submissions locally with a clear success state.
- Keep course-evaluation submissions local in the demo; do not send coursework responses to the instructor's spreadsheet.

## Design notes and constraints

- Match the current dark palette, gold accent, navigation, responsive layout, and accessibility conventions already used in the Week 11–13 pages.
- Keep examples original; use the reference for checklist/task coverage only.
- Use synthetic names/data for classmates or evaluation examples. Do not copy student grades or private roster information from the workbook.
- Use only explicit user activation for browser geolocation.
- Do not add dependencies/build tooling; continue the React 18/Babel CDN approach already used by this archive.
- Preserve unrelated capstone and FindIt AI content.
- No automated tests were requested. Review changes through targeted manual page/interaction checks before claiming completion.

## Non-goals

- Reproduce the instructor's LMS quizzes, forms, grades, or attendance systems.
- Submit coursework or peer evaluations on Alisher's behalf.
- Claim that following a peer reference guarantees a grade.
- Rewrite unrelated weeks or redesign the archive globally.

## Acceptance criteria

- Week 11 index and course archive expose Week 11_2, and all eight demos work.
- Week 12_1 includes the cart, counter history/undo, and three state exercises.
- Week 12_2 accepts city and coordinate searches, offers click-to-use geolocation, displays required weather data, handles stale requests/errors, and includes GitHub lookup plus three effect exercises.
- Week 13_1 includes profile and registration, evaluation/contact form coverage, and all three practice exercises; both data-submission demos remain local.
- Week indices, navigation, and archive links resolve correctly; the pages remain usable at mobile widths and are consistent with the current visual style.
- Existing unrelated site content remains intact.
