# amreshsharma.com.np

Personal portfolio of Amresh Sharma, Data Engineer. Built with Next.js (App Router), TypeScript and Tailwind CSS,
exported as a static site and deployed to GitHub Pages.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
```

## Update content

All text, links, projects and credentials live in `src/data/profile.ts`. Images go in `public/img/`, the resume in
`public/pdf/`.

## Deploy

Pushing to `master` runs `.github/workflows/deploy.yml` (build → upload `out/` → deploy to GitHub Pages).
`public/CNAME` keeps the custom domain.
