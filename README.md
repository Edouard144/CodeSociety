# CodeSociety

The digital home of CodeSociety, a global developer community founded in Rwanda. We bring people together around software engineering, artificial intelligence, open source, mobile development, mentorship, and collaborative learning.

**Website:** [codesociety.space](https://codesociety.space) · **GitHub:** [KodeSociety](https://github.com/KodeSociety)

## What’s here

- An editorial, responsive homepage built around clear typography, structured content, and a restrained visual identity.
- Dedicated sections for the community’s focus areas, open source, learning, talks and events, mentorship, writing, partnerships, and contact.
- A project explorer that reads public repositories from the KodeSociety GitHub organization and handles empty or unavailable results.
- Founder profiles and community channels based on details provided by CodeSociety.

## Local development

Requirements: Node.js 24.x and npm.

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

Production hosting uses Vercel. GitHub Actions runs quality checks; Vercel's Git integration builds deployments from the repository. The root `vercel.json` sets the framework, install command, build command, and output folder.

### Vercel project settings

Import `Edouard144/CodeSociety` from GitHub using **Add New > Project**.

| Field                 | Value                                     |
| --------------------- | ----------------------------------------- |
| Project name          | `codesociety` (or another available name) |
| Framework preset      | `Vite`                                    |
| Root directory        | `./` (repository root)                    |
| Install command       | `npm ci`                                  |
| Build command         | `npm run build`                           |
| Output directory      | `dist`                                    |
| Node.js version       | `24.x`                                    |
| Production branch     | `main`                                    |
| Environment variables | None required                             |

Deploy, then check the generated `.vercel.app` URL. Asset paths use `/` for both preview and production deployments. Remove any old `VITE_BASE_PATH` setting; it is no longer used. The app uses hash navigation (`#about`, `#projects`, etc.), so it does not need a catch-all route rewrite. No server start command is needed.

### Connect codesociety.space from Namecheap

1. In Vercel, open the project **Settings > Domains** and add `codesociety.space` and `www.codesociety.space`.
2. Use `codesociety.space` as the production domain and redirect `www.codesociety.space` to it to match the site's canonical URL.
3. In Namecheap, open **Domain List > Manage > Advanced DNS > Host Records**. If Namecheap manages your DNS (BasicDNS, PremiumDNS, or FreeDNS), enter the records below. If nameservers point elsewhere, edit records at that DNS provider instead.

| Type         | Host  | Value                                                    | TTL       |
| ------------ | ----- | -------------------------------------------------------- | --------- |
| A Record     | `@`   | Exact IP shown by Vercel for `codesociety.space`         | Automatic |
| CNAME Record | `www` | Exact target shown by Vercel for `www.codesociety.space` | Automatic |

Copy the actual values from this project's Vercel Domains screen; these values can vary by project. Replace conflicting parking, redirect, A, AAAA, or CNAME records for these two hosts. Preserve unrelated records, including MX and TXT records for email. Add a verification TXT record only if Vercel requests one.

4. Wait for Vercel to show **Valid Configuration** for both domains and provision HTTPS automatically. No separate SSL certificate upload is needed for the standard setup.
5. Verify `https://codesociety.space`, the `www` redirect, images, navigation, and the GitHub project explorer. DNS propagation may take time; a registration receipt alone does not confirm live DNS or HTTPS.

Future pushes to `main` trigger production deployments through Vercel. Pull requests can receive Vercel preview deployments. The former GitHub Pages deployment job has been removed; any already-published Pages site can be unpublished in GitHub's repository Pages settings after Vercel is working.

References: [Vercel custom domains](https://vercel.com/docs/domains/working-with-domains/add-a-domain), [Vercel Node.js versions](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions), and [Namecheap host records](https://www.namecheap.com/support/knowledgebase/article.aspx/434/2237/how-do-i-set-up-host-records-for-a-domain/).

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request. Keep community claims, project links, leadership details, and event information verifiable; don’t add placeholder facts as if they were official.

## Community

- GitHub organization: [github.com/KodeSociety](https://github.com/KodeSociety)
- Website: [codesociety.space](https://codesociety.space)

Contact CodeSociety on [WhatsApp: +250 791 980 789](https://wa.me/250791980789).

The Discord channel directory is based on the channels shared by the community. Membership links open the official [Discord invite](https://discord.gg/AhUb9sYtF). Contact inquiries go directly to WhatsApp.

## Homepage content and rendering

The founder is TUYUBAHE Edouard. Team cards use name-based monograms until approved, consistently styled portraits are available. Unconfirmed X and Instagram links are omitted. Events and articles show their current availability without sample activity.

The production build prerenders the React homepage into `dist/index.html`; the browser hydrates the same component. Public contribution guidance is always available even when the live GitHub project request fails. The `.github` repository is presented as guidance, not a software project. No browser cache or analytics is used. Crawl files and standalone privacy and conduct pages are included in `public/`.
