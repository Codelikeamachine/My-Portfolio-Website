# Armaan Saraswat — Portfolio Website

A responsive personal portfolio for Armaan Saraswat, a software developer based in Hyderabad, India. The site introduces Armaan, shares selected projects and experience, and provides direct contact and social links.

## Live site

[armaan-saraswat-my-portfolio-website.vercel.app](https://armaan-saraswat-my-portfolio-website.vercel.app/)

## What’s included

- Personal introduction and professional background
- Selected projects, including SecureSphere and a personal finance tracker
- Project context, implementation details, and technology stacks
- Experience, education, and areas of technical focus
- Responsive navigation, current-section indication, and a back-to-top action
- Email contact link and copy-email control
- GitHub, LinkedIn, and Instagram profiles

## Built with

- React for reusable page sections and interactive UI
- TypeScript for component props and browser interactions
- Vite for local development and production builds
- Custom responsive CSS
- Google Fonts, with system-font fallbacks

The page is split into reusable React sections, with typed navigation, scroll tracking, reduced-motion-aware scrolling, and email-copy interactions. It is deployed as a static Vite build; it does not need a server-side runtime.

## Run locally

```sh
npm install
npm run dev
```

Create and preview a production build with:

```sh
npm run build
npm run preview
```

The email action opens a draft in the visitor’s configured mail application. The adjacent control copies the email address. Internet access is needed for Google Fonts; the page falls back to local sans-serif fonts if they are unavailable.

## Vercel settings

- Framework preset: **Vite**
- Root directory: `./`
- Build command: `npm run build`
- Output directory: `dist`
- Install command: automatic (`npm install`)
- Environment variables: none required

## Profiles

- [GitHub](https://github.com/Codelikeamachine)
- [LinkedIn](https://www.linkedin.com/in/armaansaraswat)
- [Instagram](https://www.instagram.com/imnot_armaan)
