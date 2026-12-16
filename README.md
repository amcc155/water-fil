# Atlanta Water Experts

A responsive multi-page Next.js site starter for a local whole-home water treatment company. Built with the App Router, TypeScript and Tailwind CSS. The contact form is embedded from Flyra; the out-of-area notify form remains a client-side demo and does not store or send submissions.

Plus Jakarta Sans and Inter are loaded with `next/font`, which self-hosts optimized font files in the build output.

## Run locally

```bash
npm install
npm run dev
```

Use Node.js 20.9 or newer. Open `http://localhost:3000`. Build with `npm run build` and serve the production output with `npm start`.

## GitHub Pages deployment

Pushing to `main` builds a static export and deploys the `out/` directory with GitHub Actions. In the repository settings, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The workflow reads the Pages base path at build time, so project-site routes and assets work under `/WaterFiltration/` and can adapt if a custom domain is configured.

## Project structure

```text
app/                  App Router pages, metadata, sitemap, robots and global styles
components/           Shared site shell, forms, ZIP lookup, gallery and UI components
components/ui/         Token-based buttons, cards, inputs, accordion, tabs, alert and GPG gauge
data/                 ZIP directory and reusable site content
scripts/              Theme contrast audit
styles/theme.css      Color, gradient, shadow and font tokens plus theme overrides
styles/themes.ts      Supported theme preset names and types
siteConfig.ts         Business placeholders and selected theme
tailwind.config.ts    Semantic Tailwind color utilities
```

## Business details

Edit `siteConfig.ts` to update the brand name, canonical domain, `[PHONE]`, `[EMAIL]`, `[PRICE_CITY]`, `[PRICE_WELL]`, `[LICENSE_NUMBER]`, `[HOURS]`, Atlanta postal code, and theme selection. Replace the domain with the live canonical domain before launch. The visible placeholders are intentionally centralized there.

The contact form is served in a cross-origin Flyra iframe. Review its published form, lead routing and account privacy settings before launch. The embed forwards the page query string and handles resize, redirect and configured conversion messages. The out-of-area notification form is client-side only; connect a mailing-list service before launch. Add a real analytics provider only after updating the privacy notice.

## ZIP data

Update `data/zipcodes.ts`. Each record contains ZIP, city, county, service status, water source, hardness, label, disinfectant, notes, source URL and verification date. The values currently seeded are **placeholders**. Before launch:

1. Verify municipal values against the water provider serving each address and its latest Consumer Confidence Report.
2. Record the correct report URL and a real verification date for each ZIP/provider mapping.
3. Use certified lab testing for private-well recommendations; a ZIP-level estimate is not a well test.
4. Recheck county/provider boundaries and service availability.

The homepage checker and Service Areas directory both use this same local data. The UI flags the profile as unverified until you replace the placeholder notes and source details.

## How to change colors

1. **Edit the current palette:** update the space-separated RGB channels in the `:root` block of `styles/theme.css`. Keep the semantic token names and check foreground contrast after a change.
2. **Pick a preset:** change `siteConfig.theme.preset` to `atlanta-default`, `forest`, `sunset` or `mono`. The development-only switcher previews presets live.
3. **Add a preset:** copy a complete preset block in `styles/theme.css`, rename its selector to `html[data-theme="coastal"]`, then edit its values. Add `'coastal'` to the `themePresets` list in `styles/themes.ts` and add an option to `components/ThemeSwitcher.tsx`. This keeps every token defined for the new palette; use RGB channels, not component-level color literals.

Dark mode is controlled with `siteConfig.theme.mode` (`system`, `light` or `dark`). The footer control can preview dark mode. The system setting follows `prefers-color-scheme`.

### Token reference

All color values live in `styles/theme.css`; components use semantic Tailwind classes. The `-hover` tokens feed interactive brand states, while `-contrast` tokens define foregrounds on paired brand backgrounds. Hardness colors appear only in the GPG education gauge.

| Token(s) | Used for |
|---|---|
| `--color-primary`, `--color-primary-hover`, `--color-primary-contrast` | Main actions, headings, primary bands and foreground on primary buttons |
| `--color-secondary`, `--color-secondary-hover`, `--color-secondary-contrast` | Water highlights, secondary actions and their foreground |
| `--color-accent`, `--color-accent-hover`, `--color-accent-contrast` | Scheduling actions, offer details and their foreground |
| `--color-bg`, `--color-bg-alt` | Page and alternating section backgrounds |
| `--color-surface`, `--color-surface-raised`, `--color-overlay` | Cards/forms, elevated surfaces and dark overlay/footer backgrounds |
| `--color-text`, `--color-text-muted`, `--color-text-inverse` | Body copy, supporting copy and copy on dark bands |
| `--color-link`, `--color-link-hover` | Text links and link hover states |
| `--color-border`, `--color-border-strong`, `--color-focus-ring` | Dividers, form/card outlines and keyboard focus indicators |
| `--color-success`, `--color-warning`, `--color-danger`, `--color-info` | Status messages, validation, data-quality notices and badges |
| `--color-hardness-soft`, `--color-hardness-slightly-hard`, `--color-hardness-hard`, `--color-hardness-very-hard`, `--color-hardness-extreme` | Five GPG gauge bands |
| `--gradient-hero`, `--gradient-cta` | Hero and call-to-action backgrounds, composed from primary and primary-hover tokens |
| `--theme-meta-color` | Browser theme-color value derived from the current primary token |
| `--shadow-color` | Shared RGB source for card and soft shadows |
| `--font-heading`, `--font-body` | Heading and body font stacks |

Tailwind maps each palette token in `tailwind.config.ts`, so use utilities such as `bg-primary`, `text-text-muted`, `border-border` and `bg-hardness-hard`, including opacity modifiers. Hero/CTA gradients and the two shared shadow styles also resolve through theme tokens.

### Contrast check

Run `node scripts/check-contrast.mjs` to print the contrast ratio for each preset’s three paired brand foreground/background tokens. Each pair must be at least 4.5:1 for WCAG AA normal text. Re-run it after editing a preset. It checks the paired brand tokens; also review text, status, focus and dark-mode combinations when changing them.

## Content and launch checklist

- Verify each city-water profile against current utility reports and remove all placeholder hardness claims.
- Replace the six placeholder testimonials with real customer reviews only, used with permission.
- Replace gallery artwork with original, compressed installation photos and accurate alternative text.
- Add the real license number and confirm business hours and insured status.
- Confirm city and well installed pricing, equipment scope, utility/provider boundaries and service ZIPs.
- Confirm the Flyra form is published and routed to the correct lead pipeline; connect notify-me storage and update privacy language for actual practices.
- Add real written warranty details and have legal pages reviewed with an attorney.
- Run the contrast audit, inspect light and dark mode, and review keyboard access on mobile and desktop.
- Configure live analytics only if desired and update the privacy notice accordingly.

## SEO

Page metadata and canonical URLs are defined per route. LocalBusiness, FAQPage and BreadcrumbList structured data are included. Next.js generates `/sitemap.xml` and `/robots.txt` from `app/sitemap.ts` and `app/robots.ts`. Update the canonical domain in `siteConfig.ts` before publishing.
