# Sonal Pathinayaka, portfolio

Next.js static site, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static files in out/
```

- All text lives in `src/data/site.js`.
- The working models are `src/components/CoffeeOrder.jsx`, `TicketPool.jsx` and `TimeOverlap.jsx`.
- The CV is the `/cv` page. After editing it, print it to `public/Sonal-Pathinayaka-CV.pdf` (A4, no headers or footers).
- For a project site instead of a user site, set `NEXT_PUBLIC_BASE_PATH=/repo-name`. The workflow does this itself.
