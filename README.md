# unfoldapp.co

The website of Unfold, a personal Bible study and daily devotional app for iPhone and iPad. Next.js, exported as static files to `dist`.

```sh
npm ci
npm run dev        # http://localhost:3000
npm test && npm run lint && npm run typecheck && npm run build
```

- `content/` holds the words of the search pages, guides, methods and most of the home page.
- `components/home/` is the home page's sky (one WebGL shader), its 3D phone (`phone-gl.ts` draws it, `phone.tsx` says where it stands in each section) and the parts visitors can touch. `engine.ts` is the one clock they share.
- `app/v/` opens a verse someone sent from the app: one light, and the verse opens from it. `lib/light-link.ts` reads the link, `components/light/` draws it. It has no menu and stays out of search. The verse and the name stand after the link's `#`, so they never reach a server, and nothing on the page may send them to one. The page asks for the text of the whole book, so a server sees which book it was and no more.
- `public/bsb/` is the text of that page, the Berean Standard Bible (public domain). It is the same text the app uses, from [bereanbible.com's tables](https://bereanbible.com/bsb_tables.txt), with a few words that ran together set apart, so a verse reads the same in both. There is one file per book: its chapters, and `null` for a verse this Bible leaves out. Everything in `public/light/` was made for the page: `card.jpg` and `card.mp4`, the picture a message shows, are drawn by the same light, and `open.m4a` holds no recordings of others.
- Every other page is a `SitePage`: its `opening` stands under the same sky, and its words lie on the world below. `PageRail` turns the headings into a constellation that lights as you read.
- A section asks for its light with `skyAt({ horizon, sun, day, glow, stars })`. The words turn dark or light with it.
- `components/site-page.tsx` frames those pages.
- The pictures in `components/home/shots/` are screens of the real app, without their status bar.
