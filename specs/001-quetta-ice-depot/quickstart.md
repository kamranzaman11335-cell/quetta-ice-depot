# Quickstart

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (default `http://localhost:5173`).

## Build and preview

```bash
npm run build
npm run preview
```

## Check the feature end to end

1. Open at 1280px, 768px and 360px widths. No horizontal scrollbar.
2. Hero shows the headline, address area, seven-brand trust row and product ice window.
3. Scroll to **Drinks & prices**. Click a brand proof pill (e.g. Pepsi) and confirm only that brand is shown. Click **All brands** to restore seven.
4. In Pepsi card, select **1.5L PET** and confirm the price shows `Rs 186` and unit reads `per piece`. Select **Case · 1.5L × 6** and confirm `Rs 1,116` and case unit.
5. Set quantity to 2 and click **Add to order**. Toast appears and header tray count becomes 2.
6. Open **My order**. Confirm line, stepper and subtotal. Change quantity with +/− and remove the line. Empty tray shows the empty state.
7. Add two different brands. Open the drawer, fill event fields and click **Copy order list**. Paste somewhere and confirm the message includes all lines and details.
8. Click **Send order on WhatsApp** and confirm a new tab opens at `wa.me/923402042817` with a prefilled message.
9. In **Function cooler**, set guests to 200. Confirm suggested mix is Cola Next 1.5L × 23, 7UP 1.5L × 15, Mirinda 1.5L × 12, Sting 250ml × 40. Click **Add estimate to tray**; drawer opens with the four lines.
10. In the drawer, press Escape; it closes and page scroll returns. Reopen from header; focus is on the close button.
11. Toggle mobile menu at 360px; links close the menu and jump to sections.
12. Enable reduced motion in DevTools and confirm the marquee does not animate.
13. Run `npm run build`; expect exit code 0.

## Update prices

Edit the `price` values in `src/data/products.js`. Prices are whole PKR numbers. Update the `PRICE_CHECKED` date in the same file after changes.

## Update phone and WhatsApp

Contact details are owner-confirmed: `+92 340 2042817` for calls and WhatsApp, open daily from 9:00 AM to 11:00 PM. To change them, edit `phoneDisplay`, `phoneHref` and `whatsapp` in `src/data/site.js` (digits with country code, e.g. `923402042817`).
