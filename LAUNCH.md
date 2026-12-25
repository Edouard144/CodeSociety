# Launch content and functionality

The current site is a single-page experience with nine sections. These items still need completion before describing it as a complete production community platform:

- Build dedicated pages for projects, learning, events, community, articles, partnerships, contact, and About if separate URLs remain a requirement.
- Replace sample coach names, specialties, availability, and photo spaces with approved profiles.
- Supply the Discord invite; community membership links currently use GitHub as the approved temporary destination. Contact inquiries use WhatsApp at +250 791 980 789.
- Confirm ownership of the X and Instagram accounts linked with the KodeSociety handle. LinkedIn company page 145650396 was confirmed by the community owner.
- Publish confirmed event dates and articles; the current sections explicitly indicate pending content.
- If a website inquiry form is needed in addition to WhatsApp, connect a real submission service before enabling it.
- Confirm image provenance, captions, and permission to publish the supplied photos.
- Connect codesociety.space and www.codesociety.space in Vercel and configure Namecheap DNS using the deployment guide in README.md. Verify HTTPS and the www redirect. Canonical and social-sharing metadata use https://codesociety.space; preview deployments use root-relative asset paths.
- Review desktop, tablet, phone, keyboard navigation, and reduced-motion behavior in a browser before release.

Run `npm run lint`, `npm run format:check`, `npm test`, and `npm run build` before publishing changes.
