# Quetta Ice Depot — Cold Drink Agency Website

A single-page website for **Quetta Ice Depot**, a cold drink agency at Noor Masjid Road, Block 2, PECHS, Karachi. It is built to sell cold drinks to marriage halls, caterers and large family functions.

The site presents seven brands — Pepsi, 7UP, Mirinda, Sting, Cola Next, Fizup and Creature — with every common single size and case option, indicative market prices, a function quantity planner, and an order tray that sends the complete order to WhatsApp.

## Tech used

- React 19 + Vite
- Plain CSS with custom properties (no UI kit or CSS framework)
- `lucide-react` icons
- Google Fonts: Anton, Manrope, Noto Nastaliq Urdu
- No backend, database, login or payment gateway

## Run locally

```bash
npm install
npm run dev
```

Open the URL that Vite prints (default `http://localhost:3000`).

```bash
npm run build     # production build
npm run preview   # preview the production build on port 3000
```

## What is included

- **Hero:** "Thanda full. Function full." with a chilled product window, seven-brand promise and direct routes to prices and the planner.
- **Why Us:** speaking to halls, caterers and family hosts, with all seven brands in one place.
- **Drinks & prices:** brand filters and seven brand cards. Each card switches between single sizes and case packs, updates price and image, and adds a chosen quantity to the tray.
- **Function cooler:** guest slider from 50 to 1,000 that suggests Cola Next 1.5L, 7UP 1.5L, Mirinda 1.5L and Sting 250ml quantities, priced at indicative rates.
- **Order tray:** slide-over drawer with quantity controls, remove/clear, optional function details, live subtotal, WhatsApp order link and a one-click copy order list.
- **Process, FAQ, contact and map link** for the PECHS address.

## Update prices

All prices are in `src/data/products.js`. Edit the `price` number (whole PKR) for the pack, then update `PRICE_CHECKED` to the date you checked them.

The current prices are **indicative retail prices** checked on 29 Dec 2026 from Naheed.pk listings, with gaps and some case cartons from Daraz / Carrefour listings. They are not a wholesale quotation. The page says this clearly.

## Business contact and hours

Contact details live in `src/data/site.js`:

```js
phoneDisplay: '+92 340 2042817',
phoneHref: 'tel:+923402042817',
whatsapp: '923402042817',
hours: 'Open daily · 9:00 AM – 11:00 PM',
```

The call and WhatsApp number **+92 340 2042817** and the daily hours **9:00 AM – 11:00 PM** are confirmed by the owner. If the number changes, update `phoneDisplay`, `phoneHref` and `whatsapp` together.

## Product images

Product photos are local files in `public/images/products/` and were taken from Naheed.pk and Daraz/Carrefour product listings. They belong to their respective brands and retailers. Replace them with official brand assets before a paid campaign if needed.

The two Creature visuals (`creature-250.svg`, `creature-500.svg`) are original illustrations, because no usable public packshot was available. Replace them with real photos when the owner provides them.

## Project documents

- `.specify/memory/constitution.md` — project rules
- `specs/001-quetta-ice-depot/spec.md` — feature specification and assumptions
- `specs/001-quetta-ice-depot/plan.md` — technical plan
- `specs/001-quetta-ice-depot/research.md` — research decisions
- `specs/001-quetta-ice-depot/data-model.md` — data rules
- `specs/001-quetta-ice-depot/contracts/ui-contract.md` — UI and interaction contract
- `specs/001-quetta-ice-depot/quickstart.md` — end-to-end check list
- `specs/001-quetta-ice-depot/tasks.md` — tasks and status
- `CLAUDE.md` — builder rules

## Folder map

```text
public/images/products/   Local product photos and Creature SVG illustrations
src/App.jsx               Tray state, totals, WhatsApp message, drawer wiring
src/data/products.js      Brands, packs, prices, images
src/data/site.js          Business details, navigation, event content
src/lib/order.js          Estimate formula, order message, WhatsApp URL
src/components/           Page sections and order drawer
src/styles.css            Design system, layout, responsive rules, animations
```
