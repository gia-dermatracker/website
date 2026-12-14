# website
Where all the website files live

## Structure

Static site, served from the repo root — no build step, no framework.

- `index.html`, `story/`, `businesses/`, `investors/`, `contact/`, `survey/` — the pages. Each is a real HTML document with its own URL and its own title/description/Open Graph tags. (`/survey/` embeds the Google Form and is `noindex`.)
- `assets/site.css` — shared styles, built on the **Gia design system** ("Aero Aqua · Sky Pool"). The tokens at the top mirror the design system's `tokens.json`; the rest is a small component library (`.btn-primary`, `.card`, `.card-navy`, `.chip`, `.bubble`, `.motion-hero` and its H1/H3/H4/H5 variants, and so on). Change a value there, not in the pages.
- `assets/site.js` — small vanilla-JS behaviors: the "how it works" step picker and pausing hero video under reduced motion.
- `assets/brand/` — copied from the design system: the `gia.` logos, the hero clips with their poster stills, and the animated icons (`icons/`).
- `favicon.svg`, `favicon-*.png`, `apple-touch-icon.png`, `icon-*.png`, `site.webmanifest` — the app icons from the design system's **App icons** group.
- `uploads/` — photos used on the pages.
- `robots.txt`, `sitemap.xml` — for search engine crawling at `gia-derma.com`.

The design system is the source of truth for colours, type, components, clips and icons. When it changes, copy the new values or files across rather than inventing new ones here.

Edit the pages above directly — there's no separate design source anymore. (An earlier version of this site was built from a Claude-Design canvas file under `landing_page/`; that's been removed since it required manually porting every edit over to these files to keep them in sync. It's still in git history if ever needed again.)

## Future directions

- **"Get the app" replaces "Join the waitlist".** Once the app is in the stores, swap every waitlist call to action for "Get the app": the nav button on each page, the waitlist sections on Home, Our story and Contact, and the hero buttons. The design system's hero layouts already show an outlined "Get the app" button in the nav. The LaunchList widget and its script can then come out.
- **A "Community results" page.** Honest, aggregated results from people with similar skin: how many people, how similar their skin is, and what worked, labelled as community results rather than medical claims. The design system reserves the **Splash** clip for community results, and the **Skin match** and **Progress** icons suit it. Add it to the nav and footer when it exists.
- **Shared partials.** The nav, footer, waitlist and follow-along blocks are repeated in every page. A small build step (for example Eleventy) would let each live in one file.

## Hosting

Live on GitHub Pages at `gia-derma.com`, served from the repo root with a `CNAME` file for the custom domain.
