# Pink Envelope Wedding Invitation (Next.js)

An interactive, animated wedding invitation website: pearl envelope → wax seal pops → flap folds open in 3D →
envelope slides away → satin ribbon unties → invitation card fades in, followed by scroll-animated sections.

## Run it

```bash
npm install
npm run dev        # open http://localhost:3000 (use your phone on the same Wi-Fi: http://<your-ip>:3000)
```

No animation libraries are needed. Every effect is CSS + React state, so it stays fast on mid-range phones.

## Customize

| What | Where |
|---|---|
| Names, date, venue, schedule, dress code, RSVP date | `data/wedding.ts` (only file you need to edit) |
| Couple photo | put `couple.jpg` in `/public`, set `photo: "/couple.jpg"` |
| Background music | put `music.mp3` in `/public` (starts on the tap that opens the envelope) |
| WhatsApp/Instagram link preview | add `/public/og.jpg` (1200×630) |
| Colours | CSS variables at the top of `app/globals.css` |
| Animation timing | `STEPS` array in `components/Envelope.tsx` and the matching `transition` durations in `globals.css` |

### Swapping in real artwork

The envelope, seal, ribbon and building are drawn as vector placeholders in `components/Art.tsx` and the pearl texture
is pure CSS (`.pearl` in `globals.css`). For a more premium look, design layered transparent PNGs/WebPs at 1080×1920
(envelope body, flap, seal, ribbon left/right, bow) and replace the matching elements with `<img>` tags. Keep the
same class names and the animations keep working. Keep each image under ~300 KB.

## Opening sequence

| Time after tap | What happens | CSS class added to `.intro` |
|---|---|---|
| 0 ms | Seal pops off, envelope settles back | `is-seal` |
| 450 ms | Flap folds open (3D `rotateX`) | `is-flap` |
| 1650 ms | Envelope slides down, ribbon pocket appears | `is-slide` |
| 2900 ms | Ribbon unties | `is-untie` |
| 4000 ms | Intro fades, names write in | `is-reveal` |

## RSVP → Google Sheets (optional)

1. Create a Google Sheet → Extensions → Apps Script, paste:
   ```js
   function doPost(e) {
     const d = JSON.parse(e.postData.contents);
     SpreadsheetApp.getActiveSheet().appendRow([d.receivedAt, d.name, d.attending, d.guests, d.message]);
     return ContentService.createTextOutput("ok");
   }
   ```
2. Deploy → New deployment → Web app → access: Anyone. Copy the URL.
3. Create `.env.local` with `RSVP_WEBHOOK_URL=<that url>` (and add it in Vercel → Settings → Environment Variables).

Without it, RSVPs are printed in the server log.

## Deploy

Push to GitHub → import on [vercel.com](https://vercel.com) → done. Add a custom domain such as `zaynandnora.com` if you like.

## Ideas to add next

- Scratch-to-reveal date (canvas) and confetti (`canvas-confetti`)
- Photo gallery carousel
- Embedded Google Map
- Lottie animation for an even more realistic ribbon
- Paper "rustle" sound effect on open
