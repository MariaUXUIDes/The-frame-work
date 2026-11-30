# Frame Works — landing (Astro)

Landing page for a photo & video studio, built from the Figma file "Landing".

- Layout (desktop 1440 + mobile 390): https://www.figma.com/design/IINxMOtMXvxCl5EqBAlsOX/Landing?node-id=125-3
- UI kit (variables, text styles, components): https://www.figma.com/design/IINxMOtMXvxCl5EqBAlsOX/Landing?node-id=121-19

## Commands
- `npm run dev` — local dev server (http://localhost:4321)
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the build

## Deploy
Every push to `main` publishes the site to GitHub Pages (`.github/workflows/deploy.yml`):
https://MariaUXUIDes.github.io/The-frame-work. `base` in astro.config.mjs is `/The-frame-work`, so
root-relative links and files from `public/` must go through `withBase()` (`src/utils/url.ts`);
images imported through `astro:assets` get the base on their own.

## Structure
```
src/
  pages/        routes (index.astro = landing)
  layouts/      BaseLayout.astro — <html>, <head>, global styles
  components/   one .astro file per Figma component / section (PascalCase)
  styles/
    variables.css  all design tokens (colours, fonts, spacing, radius, text styles)
    fonts.css      @fontsource imports
    global.css     reset + text-style utility classes; imports fonts + variables
  scripts/      client scripts (reveal.ts — scroll reveal, counter.ts — running number,
                marquee.ts — looping photo strip, forms.ts — form checks and sending,
                datepicker.ts + dates.ts — calendar for the Preferred date field)
  assets/images/  images processed by astro:assets (photos not editable in the admin)
content/        JSON edited in the Pages CMS admin (.pages.yml): hero, facts, services, portfolio,
                advantages, contacts, seo. src/data/*.ts read them and add the fixed texts.
tools/          hero-focus.mjs — builds the Hero focus images (blur + crop) from the admin's hero photo
                before every dev / build (integration in astro.config.mjs); --grain rebuilds grain.png
public/images/  photos picked in the admin (services, portfolio, hero), served as they are
public/         static files served as-is (favicon)
```

## Rules
- Tokens live only in `src/styles/variables.css`; names match the Figma WEB code syntax
  (`--color-bg-primary`, `--space-24`, `--font-heading`, …). Never hardcode colours, spacing or
  font values in components — if a value is missing, add a token there first.
- Text styles map 1:1 to Figma styles via classes in `global.css` (`.text-h2`, `.text-label-caps`, …).
- Corners are sharp everywhere (`--radius-*` = 0).
- Components: one component per Figma component (Button, Field, SectionTitle, StatCard, ServiceRow,
  ProjectCard, ListItem, Checkbox, ContactForm, TopBar, ViewfinderCorners, Footer). Section
  components live in `src/components/sections/`. Use scoped `<style>` in each component.
- Responsive: desktop-first from the 1440 layout, mobile layout at ≤ 768px (Figma mobile frame is 390).
  Tablet tweaks (no Figma frame) at 769–1200px. Wider than 1440 the content stays 1440 and centred:
  use `--layout-gutter` (it already includes `--layout-edge`); columns that touch the screen edge add
  `--layout-edge` to their width. Big display type uses `min(<Figma size>, <fluid size>)` so it fits
  phones down to 320px.
- Fonts are self-hosted via `@fontsource` — no Google Fonts requests.
- Numbers use lining figures (`font-variant-numeric: lining-nums`), except where Figma keeps the
  font's oldstyle figures: Stat Card numbers, prices and the contact phone (`oldstyle-nums`).
- Scroll reveal (GSAP ScrollTrigger) lives in `src/scripts/reveal.ts`; mark a block with `data-reveal`,
  a grid with `data-reveal-group` and its cards with `data-reveal-item`. Off with reduced motion.
- Content language: English (as in the layout).
- Admin (Pages CMS): texts and photos listed in `.pages.yml` live only in `content/*.json`; never hardcode
  them in components. Admin images are saved as `/images/…`; wrap them in `withBase()` when used.
- Forms (booking popup + Contact section) post to a Google Apps Script web app (`booking.endpoint`
  in `src/data/booking.ts`) from `src/scripts/forms.ts`: Content-Type text/plain (no CORS preflight),
  JSON body, hidden `website` field as a spam trap. On success the browser goes to `/thanks`.
