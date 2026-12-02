# FindIt AI Course Presentation — Design

## Intent
Create a web presentation for Alisher Ulmasov's FindIt AI project, linked from the Web Programming course archive. It should help the course audience understand the lost-and-found problem, see the product, and follow its key technical decisions.

## Goals
- Add a clear entry from the Course Archive to a self-contained `/presentation/` page.
- Tell the project story in the same dark navy, teal, and warm gold visual language already used by the archive.
- Use real material from the live app, with direct links to the live demo and source repository.
- Describe matching accurately as a deterministic, explainable heuristic; do not imply image recognition or machine-learning matching.
- Keep the page readable on mobile and keyboard-accessible.

## Non-goals
- Do not change FindIt AI itself or its data.
- Do not create a separate slide deck, video, PDF, or fabricated project metrics, quotes, screenshots, team claims, or progress timeline.
- Do not copy the FindIt AI app into the course archive.

## Approaches considered
1. **Web-native project presentation (selected).** One scrollable page at `/presentation/`, linked from the archive, with a live interactive app preview, project narrative, technical explanation, limitations, and demo/repository actions. This fits the reference page and the materials provided, and works as both an in-class walkthrough and a persistent course artifact.
2. **Media hub with embedded slides and video.** This would mirror the reference page's video/Canva/PDF embeds, but no presentation recording or deck was provided. Building empty embed slots would weaken the result.

## Page content and structure
- Intro with the project name, short explanation, and prominent live-demo action.
- A live interactive product preview embedded from the supplied FindIt AI URL.
- Problem and solution overview; the report → search → compare → verify flow.
- Feature summary covering reports, search and filters, saved reports, match explanations, and private contact in shared mode.
- Matching explanation and limitation: text/category/campus/country/location/time signals rank opposite-type reports; a score is a lead, not proof of ownership, and matching is not an ML or visual-recognition model.
- Technical stack and privacy approach, using facts from the source README and implementation.
- Closing links to the live app, FindIt AI repository, and Course Archive.

## Implementation choices
Use plain HTML and CSS consistent with the existing archive (`index.html`, `portfolio.css`, and `theme.js`). Add `presentation/index.html`, a page-specific stylesheet plus one Course Archive row. No JavaScript is needed for the presentation itself beyond browser-native anchor navigation. Keep copy factual and omit numbers that can change or lack evidence.

## Constraints and review
The Course Archive is a static GitHub Pages site. Preserve all existing course links and theme behavior. Verify the local page and links, then publish through the repository's existing deployment path after review.
