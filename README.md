# NFC Interactive Deck

A single-page, swipeable "card deck" web app built with **Next.js**, **TypeScript**, and **Framer Motion**. Designed to be the landing page a customer's phone opens the instant they tap an NFC tag embedded in a physical product — bridging packaging (physical) with an interactive digital experience, no app install required.

## How it fits together

1. A physical NFC tag on a product is encoded with the URL of this deployed app.
2. A customer taps the tag with their phone → the browser opens straight to the deck.
3. They swipe (or click, or use arrow keys) through a sequence of animated cards — product info, tips, a story, whatever the deck is configured to show.

## Features

- **60-card deck** driven entirely by a typed content array (`data/card-content.ts`) — swap in your own copy without touching any component code
- **Multi-input navigation**: touch swipe (left), click, and keyboard (arrow/space/enter) — accessible via `aria-*` attributes
- **Spring-physics transitions** between cards via Framer Motion (rotate + slide + fade)
- **Guards against edge cases**: empty deck, rapid double-taps mid-animation, end-of-deck
- **Background image auto-detection** — tries a few common filenames/formats so a branded background can be dropped in without config changes
- Fully static — no backend or database, deployable to any static/edge host (Vercel, Netlify)

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Framer Motion for animation
- Tailwind CSS for styling

## Getting Started

```bash
git clone https://github.com/m-aoun/nfc-interactive-deck.git
cd nfc-interactive-deck
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Customizing the deck

Edit `data/card-content.ts` — it's a plain array of strings, one per card. Drop a background image named `background.jpg`, `background.png`, or `branded-background.png` into `public/` to have it picked up automatically.

## Deployment

Build and deploy the static output to Vercel or Netlify:

```bash
npm run build
npm start
```

Point your NFC tags at the deployed URL — since the destination is just a URL, you can update the deck's content anytime without re-encoding any tags.

## Author

**Muhammad Aoun Shabbir** — [GitHub](https://github.com/m-aoun)
