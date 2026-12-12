# Adrix website: `web/`

The live Next.js 16 + React Three Fiber site. Full documentation (page contents, folder structure, where to change things) is in the [root README](../README.md); business facts are in [`../docs/business-context.md`](../docs/business-context.md).

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # TypeScript check
npm run build      # static export → out/ (what Vercel deploys)
```

Quick pointers:
- **Pages:** `app/<page>/page.tsx`
- **Contact details, socials, Mailchimp, GTM:** `lib/brand.ts`
- **Blog articles:** `lib/posts.ts`
- **Styles:** `app/globals.css`
- **Motion engine:** `lib/engine.ts`
- **WebGL scenes:** `components/three/`
