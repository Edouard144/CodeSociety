# CodeSociety

The digital home of CodeSociety, a global developer community founded in Rwanda. We bring people together around software engineering, artificial intelligence, open source, mobile development, mentorship, and collaborative learning.

**Website:** [codesociety.space](https://codesociety.space) · **GitHub:** [KodeSociety](https://github.com/KodeSociety)

## What’s here

- An editorial, responsive homepage built around clear typography, structured content, and a restrained visual identity.
- Dedicated sections for the community’s focus areas, open source, learning, talks and events, mentorship, writing, partnerships, and contact.
- A project explorer that reads public repositories from the KodeSociety GitHub organization and handles empty or unavailable results.
- Founder profiles and community channels based on details provided by CodeSociety.

## Local development

Requirements: Node.js 22.13 or later and npm.

```sh
npm ci
npm run dev
```

Vite prints the local URL after the development server starts.

## Quality checks

Run the same checks used by GitHub Actions before opening a pull request:

```sh
npm run lint
npm run format:check
npm test
npm run build
```

## Deployment

Pushes to `main` run the checks and deploy the production build to GitHub Pages. Pull requests run checks without deploying. In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once before the first deployment.

The current build targets the repository Pages URL. The custom domain `codesociety.space` did not resolve when checked, so DNS and custom-domain activation still need to be completed with the domain provider and GitHub Pages settings. See GitHub’s [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Keep community claims, project links, leadership details, and event information verifiable; don’t add placeholder facts as if they were official.

## Community

- GitHub organization: [github.com/KodeSociety](https://github.com/KodeSociety)
- Website: [codesociety.space](https://codesociety.space)

Contact CodeSociety on [WhatsApp: +250 791 980 789](https://wa.me/250791980789).

The Discord channel directory is based on the channels shared by the community. An official invite URL has not been supplied yet, so community membership links currently point to GitHub. Contact inquiries go directly to WhatsApp.
