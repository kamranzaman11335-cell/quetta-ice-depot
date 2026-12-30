# Feature specification: Quetta Ice Depot — Cold Drink Agency Website

Feature: `001-quetta-ice-depot` · Status: Implemented · Date: 2026-12-29

## Overview

A single-page website that helps Quetta Ice Depot sell cold drinks in bulk to marriage halls, caterers and large family functions in Karachi. It presents all seven brands, every common pack size, single-piece and case pricing, a function quantity planner, and an order tray that sends the complete order to WhatsApp.

## User scenarios and testing

### US1 — Event organizer checks the range (P1)
As a marriage hall manager, I want to see all brands, sizes and indicative prices, so that I know the agency can cover my function.
- Opening the page shows the agency name, address area, brands and an obvious route to the price list.
- The catalogue lists Pepsi, 7UP, Mirinda, Sting, Cola Next, Fizup and Creature.
- Selecting a brand filter shows only that brand.
- Choosing a size updates the price, unit and product image. Case options are clearly marked as cases.

### US2 — Customer builds and sends an order (P1)
As a host, I want to collect drinks from different brands and send the list on WhatsApp, so that I can confirm rates and delivery in one message.
- Adding a product increases the tray count and shows a confirmation message.
- The order drawer shows each line, quantity controls, line total and estimated subtotal.
- The customer can add function details (event type, date, venue, guests, name).
- "Send order on WhatsApp" opens WhatsApp with a complete, readable order message.
- "Copy order list" copies the same message to the clipboard.

### US3 — Host estimates quantity for guests (P2)
As a host, I want a suggested bottle and can count for my guest count, so that I do not order too little or too much.
- Moving the guest slider from 50 to 1000 updates bottles, cans, case equivalents and estimated cost.
- "Add estimate to tray" adds the suggested mix and opens the drawer.
- The result is labelled as an estimate and is not a guarantee.

### US4 — Visitor contacts or finds the depot (P2)
As a visitor, I want the address, map link and contact actions, so that I can visit or message the agency.
- Header, contact section and footer show the same phone, address and map link.
- The map link opens the address in Google Maps in a new tab.
- FAQ answers common questions about single pieces, cases, delivery, advance booking and price changes.

## Functional requirements

- **FR-001** The header MUST show the business name, section links, tray button with live count, and phone action.
- **FR-002** The hero MUST state the agency name, PECHS Karachi, target customers and the seven brands, with a primary route to the catalogue.
- **FR-003** The catalogue MUST contain exactly these brands: Pepsi, 7UP, Mirinda, Sting, Cola Next, Fizup, Creature.
- **FR-004** Each brand MUST offer its available single sizes and at least one case option where a case is sold.
- **FR-005** Prices MUST be stored in `src/data/products.js` and marked as indicative on the page.
- **FR-006** Brand filters MUST include "All" and each brand, and MUST work with mouse, touch and keyboard.
- **FR-007** Selecting a size MUST update price, unit label and image without reloading the page.
- **FR-008** Customers MUST be able to choose a quantity from 1 to 99 before adding to the tray.
- **FR-009** Adding the same SKU twice MUST merge quantities instead of creating a duplicate line.
- **FR-010** The tray drawer MUST show items, line totals, estimated subtotal, event fields and two actions: WhatsApp and copy.
- **FR-011** The WhatsApp message MUST contain each item, quantity, line total, subtotal and any filled event details.
- **FR-012** The tray MUST close with the close button, overlay click or Escape key, and MUST lock page scrolling while open.
- **FR-013** The guest estimator MUST accept 50–1000 guests and use 2 glasses per guest, 7 glasses per 1.5L bottle and 1 can per 250ml serve.
- **FR-014** The guest estimator MUST show suggested Cola Next 1.5L, 7UP 1.5L, Mirinda 1.5L and Sting 250ml quantities.
- **FR-015** The site MUST include event-use guidance for weddings/walimas, mehndi/mayun and aqiqah/birthday/family dawats.
- **FR-016** The site MUST include the Noor Masjid Road, Block 2 PECHS address and a Google Maps link.
- **FR-017** The site MUST NOT require a backend, login, payment gateway or cookie consent to place an order.
- **FR-018** The layout MUST work at 360px, 768px and 1280px widths without horizontal scroll. On phones, the catalogue MUST show one product card per row, and the built CSS MUST use classic `(max-width: ...)` media queries so older mobile browsers get the same responsive layout. Responsive overrides MUST come after the base rules in the bundled CSS, so the phone layout (one card per row) always wins over the desktop three-column rule.
- **FR-019** Motion MUST be disabled or reduced when `prefers-reduced-motion: reduce` is set.
- **FR-020** All images MUST be local files under `public/images/products/`.

## Success criteria

- **SC-001** A first-time visitor can name at least five brands and find a 1.5L price within 30 seconds.
- **SC-002** A three-brand order can be added and a WhatsApp-ready message can be generated in under 60 seconds.
- **SC-003** Every catalogue option shows a price, a unit and an image on a 360px screen.
- **SC-004** The build completes with zero errors and the preview loads without console errors.
- **SC-005** The owner can change any price by editing one line in `src/data/products.js`.
- **SC-006** All four user stories pass their acceptance checks in the preview.

## Key entities

- **Brand**: name, slug, tagline, accent colour, soft tint, product visual.
- **Pack / SKU**: id, brand, size label, kind (single or case), price in PKR, unit note, image.
- **Tray line**: SKU id, quantity, unit price (derived).
- **Function details**: event type, date, venue/area, guest count, customer name.
- **Estimate**: guest count, total glasses, four suggested lines and estimated total.

## Assumptions

- **Phone / WhatsApp:** owner-confirmed call and WhatsApp number `+92 340 2042817`, stored as `phoneDisplay`, `phoneHref` and `whatsapp` in `src/data/site.js`.
- **Hours:** owner-confirmed daily hours, shown as "Open daily · 9:00 AM – 11:00 PM".
- **Prices:** indicative retail prices checked on 2026-12-29 from Naheed.pk and Daraz/Carrefour listings. They are not a quotation. Delivery charges and bulk discounts are confirmed on WhatsApp.
- **Delivery areas:** PECHS and nearby Karachi areas are mentioned as enquiry areas, not guaranteed delivery zones.
- **Creature packshot:** no usable public packshot was available, so the two Creature visuals are original illustrations. Replace them with real photos when available.
- **Creature sizes and price:** assumed 250ml can at Rs 100 and 500ml PET at Rs 140; confirm with the owner.
- **Brand imagery:** product photos belong to their respective brands and retailers; they are used here as indicative product images. Replace with official brand assets before a paid campaign if required.
