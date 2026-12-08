# ZiriVerse website

Next.js (App Router) site for the ZiriVerse Google Play developer page: Ziri Browser, KryptSafe, BillZiri.

```bash
npm install
cp .env.example .env.local   # set NEXT_PUBLIC_SITE_URL
npm run dev
```

- App content: `src/lib/apps.ts` (drives home, `/apps/[slug]`, sitemap, JSON-LD)
- SEO: `src/lib/site.ts`, `src/lib/schema.ts`, `src/app/{sitemap,robots,manifest}.ts`
- Social images: `public/og/*.png` (1200x630). Icons: `public/icons`, `src/app/icon.svg`, `favicon.ico`, `apple-icon.png`
- Set `NEXT_PUBLIC_SITE_URL` **before building**; it is inlined at build time.
