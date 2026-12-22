# Mahmoud Ali, portfolio

Arabic and English portfolio built with Next.js, Tailwind CSS and Motion.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Replacing the placeholder content

| What | Where |
| --- | --- |
| Email, CV, social links, draft notice | `src/content/site.ts` |
| Arabic text | `src/content/ar.ts` |
| English text | `src/content/en.ts` |
| Project list and order | `projectSlugs` in `src/content/types.ts` |
| Project artwork | `src/components/ProjectArt.tsx` |
| Colours, corners, type | `src/app/globals.css` |

Both language files share one type, so a missing translation fails the build.
Set `isDraft` to `false` in `src/content/site.ts` to remove the draft notice and
allow search engines to index the site.
