# Week 14 · API Integration

A React-based API integration assignment aligned with the Week 14 examples and exercises.

## Tasks included

- **Homework — GitHub-powered portfolio:** load the GitHub profile, public repositories, language filter, repository details, and latest commits.
- **E1 — GitHub Repository Explorer:** search by username, fetch ten recently updated repositories, filter by language, and handle loading, 404, rate-limit, and network errors.
- **E2 — Async work inside useEffect:** demonstrate an async function inside an effect and abort the request during cleanup.
- **E3 — Fetch a post:** load JSONPlaceholder posts and demonstrate loading, success, and missing-resource states.
- **E4 — response.json() vs JSON.parse():** compare asynchronous response-body parsing with synchronous parsing of an existing string.
- **E5 — HTTP status and content type:** inspect response.ok, status, content-type, and body preview.

## Run and test

Open `index.html` from GitHub Pages. React 18 and Babel load from public CDNs; no build step is needed. The GitHub API is unauthenticated and rate-limited, so wait and retry if GitHub returns HTTP 403/429. JSONPlaceholder demos require an internet connection.

The examples use public read-only API endpoints. No GitHub token is stored in the page, and no data is written to GitHub.
