# unfoldapp.co

The website of Unfold, a personal Bible study and daily devotional app for iPhone and iPad. Next.js, exported as static files to `dist`.

```sh
npm ci
npm run dev        # http://localhost:3000
npm test && npm run lint && npm run typecheck && npm run build
```

- `content/` holds the words of the search pages, guides, methods and most of the home page.
- `components/home/` is the home page's sky (one WebGL shader), its 3D phone (`phone-gl.ts` draws it, `phone.tsx` says where it stands in each section) and the parts visitors can touch. `engine.ts` is the one clock they share.
- A section asks for its light with `skyAt({ horizon, sun, day, glow, stars })`. The words turn dark or light with it.
- `components/site-page.tsx` frames every other page.
- The pictures in `components/home/shots/` are screens of the real app, without their status bar.
