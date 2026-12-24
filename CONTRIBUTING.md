# Contributing to CodeSociety

Thanks for helping improve CodeSociety’s website. Issues and pull requests should make the site clearer, more useful, accessible, or easier to maintain.

## Before you start

- Search existing issues and pull requests to avoid duplicating work.
- For a substantial change, open an issue first to discuss the goal and shape of the work.
- Keep community facts verifiable. Don’t invent people, projects, events, statistics, partner names, or contact details.
- Keep the site responsive and respect `prefers-reduced-motion`.

## Set up the project

Use Node.js 22.13 or later.

```sh
git clone https://github.com/Edouard144/CodeSociety.git
cd CodeSociety
npm ci
npm run dev
```

## Make and check a change

Create a focused branch, make the change, and run the project checks:

```sh
git switch -c feat/short-description
npm run lint
npm run format:check
npm test
npm run build
```

Use a clear commit subject, for example:

```text
feat: add verified learning roadmaps
fix: keep project cards readable on mobile
docs: clarify local setup
```

## Open a pull request

- Explain the user-facing change and why it helps.
- Include screenshots for visual changes, including a narrow viewport when relevant.
- Mention the checks you ran and any checks you could not run.
- Link related issues and use verified source links for new community information.
- Keep the pull request focused so it is straightforward to review.

GitHub Actions runs linting, tests, and a production build on pull requests. Merging to `main` deploys the site through GitHub Pages.
