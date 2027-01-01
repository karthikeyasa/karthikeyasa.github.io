# Karthikeya S Arun — Personal Portfolio

A fast, responsive, accessible personal portfolio built with **React**, **Vite**, **TypeScript**, **Tailwind CSS**, **React Three Fiber / Three.js**, and **Framer Motion**.

**Live site:** [https://karthikeyasa.github.io/portfolio-website/](https://karthikeyasa.github.io/portfolio-website/)

## Features

- Dark theme by default (deep navy with violet & cyan accents) with a persistent light mode toggle
- Interactive, lazy-loaded 3D **KSA** monogram scene with floating geometric shapes that responds to pointer movement and scroll (pure Three.js, lighter scene on phones, static CSS fallback when WebGL is unavailable or `prefers-reduced-motion` is enabled)
- Single-source content file (`src/data/portfolio.ts`) with `withBase()` helper so all public assets work under `/portfolio-website/`
- Real project screenshots with an interactive carousel and keyboard-accessible lightbox
- Grouped technical skills (no percentage bars)
- Scroll-animated timeline for hackathons, workshops, and certificates
- `mailto:` link + one-click Copy Email button with accessible confirmation
- Auto-detected **Download Resume** button (hidden until `public/resume.pdf` exists)
- Easy photo swap slot in the About section (shows the `KSA` monogram until `photoUrl` is set)
- SEO canonical, Open Graph (1200×630 PNG), Twitter card metadata, SVG favicon, and `robots.txt`
- Automated deployment to GitHub Pages via GitHub Actions on every push to `main`

---

## Local Development

```bash
npm install
npm run dev
```

Build for production and preview locally under the GitHub Pages base path (`/portfolio-website/`):

```bash
npm run build
npm run preview
```

Lint and typecheck:

```bash
npm run lint
npx tsc --noEmit
```

---

## Editing Your Content

Almost everything lives in **one file**: [`src/data/portfolio.ts`](src/data/portfolio.ts).

You can update:
- **Profile & About:** `name`, `headline`, `institution`, `heroSummary`, `aboutParagraphs`, `quickFacts`
- **Skills:** `skills` array (grouped by category)
- **Projects:** `projects` array (title, subtitle, badge, attribution note, problem solved, key features, tech stack, GitHub & demo URLs, wake-up note, screenshots)
- **Hackathons, Workshops & Certificates:** `certificates` array
- **Contact:** `contact.email`, `contact.githubUrl`, `contact.linkedinUrl`

Use `withBase('path/inside/public')` for any new local assets placed in `public/`.

---

## Adding Your Resume

1. Export your resume as a PDF named `resume.pdf`.
2. Place it at:
   ```text
   public/resume.pdf
   ```
3. Commit and push to `main`. The **Download Resume** button in the navbar and hero automatically appears when `/portfolio-website/resume.pdf` is served with `Content-Type: application/pdf` and stays hidden otherwise.

---

## Adding a Profile Photo Later

1. Place your image in `public/` (for example `public/profile.jpg`).
2. In `src/data/portfolio.ts`, change:
   ```ts
   photoUrl: null as string | null,
   ```
   to:
   ```ts
   photoUrl: '/profile.jpg' as string | null,
   ```
3. The About section automatically swaps from the `KSA` monogram card to your framed photo (automatically resolved with `withBase()`).

---

## Updating Project Screenshots

- **Sahayak:** `public/projects/sahayak/` (`landing.png`, `assessment.png`, `profile.png`, `results.png`)
- **School Management System:** `public/projects/school-mgmt/` (`dashboard.png`, `reports.png`, `marks.png`, `student_search.png`)

To add or replace a screenshot, save the image inside `public/projects/<project>/` and update its entry in the `screenshots` array inside `src/data/portfolio.ts`.

---

## Deploying to GitHub Pages

Deployment is automated by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

1. In your GitHub repository, open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
4. GitHub Actions runs `npm ci`, builds with `vite build` (`base: '/portfolio-website/'`), and publishes `dist/` to:
   `https://karthikeyasa.github.io/portfolio-website/`

A backup of the previous static portfolio is kept on the `old-portfolio` branch.

---

## Updating SEO / Open Graph Tags

Edit [`index.html`](index.html) to customize `<title>`, `<meta name="description">`, canonical URL, Open Graph (`og:*`), and Twitter card tags. Replace `public/og-image.png` (`1200×630` PNG) if you want a custom social preview card.
