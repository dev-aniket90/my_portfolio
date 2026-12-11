# Freelance Portfolio (Next.js)

A one-page portfolio site for a freelance custom software engineer, built with Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

Design: soft pastel, neo-brutalist style (pastel section backgrounds, Space Grotesk type, dark outlined cards with hard offset shadows, lavender accent). All colors are defined at the top of `app/globals.css`.

Sections: Hero, Services, Toolbox, Experience (4 companies), Selected work (8 projects), Process, Testimonials, Contact form.

## Run it locally

You need Node.js 20 or newer (https://nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

All text lives in **`data/content.ts`**: your name, tagline, email, socials, stats, services, skill groups, experience, projects, testimonials and process steps. The hero sentence is in `components/Hero.tsx`. Everything there is placeholder content, so replace it with your own.

To use real project screenshots, put images in `public/projects/` and swap the mock screen in `components/Projects.tsx` for a Next.js `<Image />`.

## Contact form

`app/api/contact/route.ts` validates submissions and logs them to the server console. To receive them by email, connect a provider such as Resend, SendGrid or Formspree in that file.

## Deploy for free (no domain needed)

1. Create a free account at https://vercel.com.
2. Install the CLI with `npm i -g vercel`, then run `vercel` in this folder and follow the prompts.
3. Your site goes live at `your-project.vercel.app`. You can add a custom domain later in Vercel's project settings.
