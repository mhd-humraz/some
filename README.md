# Muhammed Humraz H. — Portfolio

A dark, editorial portfolio made with React, TypeScript and Vite. Its hero turns the local portrait into an interactive ASCII canvas; featured projects open technical case studies grounded in their public repository documentation.

## Run locally

Requires Node.js 20.19+ (Node.js 24 recommended) and npm.

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```powershell
npm run build
npm run preview
```

## Deploy

Deploy the repository to Vercel, Netlify or another static host using:

- Build command: `npm run build`
- Output directory: `dist`

The site is a single-page application. Configure the host to serve `index.html` for the root route.

## Contents

```text
public/
  favicon.svg
  images/humraz.webp
src/
  components/
    AsciiPortrait.tsx
    CaseStudy.tsx
    ProjectArtwork.tsx
  data.ts
  App.tsx
  main.tsx
  styles.css
```

Project summaries and case-study content are centralized in `src/data.ts`. The portrait renderer uses the local image at `public/images/humraz.webp`. Its pointer response is confined to a 56 CSS-pixel radius and reduced-motion preferences disable displacement.

## Content that still needs confirmation

- The reference screenshot mentioned in the brief was not available in the workspace; the current visual follows the written direction.
- Employment, community leadership, event participation, CTF/hackathon, poster-presentation and award details are not claimed here until titles, dates and evidence are confirmed.
- No email address was supplied, so contact links use the provided GitHub and LinkedIn profiles.
- Additional project details for StudyBuddy AI, Chatteem Kaloom, TimeLens, CertifyPro and Eye Canvas were not available in verified project documentation and are not listed.
- Case studies do not claim unpublished benchmarks, performance results, hardware integration or production safety functionality.
