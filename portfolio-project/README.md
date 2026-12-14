# Sonal Pathinayaka, portfolio

Next.js static site, deployed to GitHub Pages by `.github/workflows/pages.yml` on every push to `main`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static files in out/
```

- Most of the text is in `src/data/site.js`, the rest in `src/app/page.js`.
- The demos are in `src/components` (`CoffeeOrder`, `BookingDesk`, `SpellingShift`, `TicketPool`, `TimeOverlap`).
- The CV is the `/cv` page. After editing it, print it to `public/Sonal-Pathinayaka-CV.pdf` (A4, no headers or footers).
- For a project site instead of a user site, set `NEXT_PUBLIC_BASE_PATH=/repo-name`. The workflow does this itself.
