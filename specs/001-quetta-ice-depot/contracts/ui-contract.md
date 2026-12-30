# UI contract

## Page order

1. Announcement strip
2. Header (sticky): logo, nav, phone desktop action, `My order` button with count
3. Hero: headline, copy, CTAs, trust points, ice-window product composition
4. Brand marquee: seven brand names on marigold
5. Why Us: four reasons + target-audience panel
6. Catalogue: heading, indicative-price notice, brand filter pills, seven brand cards, tray shortcut
7. Event planner (dark): three event-use notes + guest estimator with "Add estimate to tray"
8. Process: three numbered steps
9. FAQ: native `<details>` accordion
10. Contact: large CTA, address, phone, map link, hours, brands ticker
11. Footer: identity, quick links, brands, disclaimer
12. Fixed: mobile order bar (only when tray has items), order drawer, toast

## Component responsibilities

| Component | State / props | Must do |
| --- | --- | --- |
| `App` | `cart`, `drawerOpen`, `filter`, `toast`, `lastAdded` | Own tray state, build WhatsApp message, pass handlers down |
| `Header` | `cartCount`, `onOpenTray`, `onGoCatalog` | Mobile menu toggle, anchor links, tray count |
| `Hero` | `onGoCatalog`, `onOpenTray` | Show brand names and address area; no form |
| `Catalog` / `ProductCard` | `activeBrand`, `onAdd` | Filter, select pack, quantity, add to tray, show selected price and image |
| `EventPlanner` | `onAddEstimate` | Guest slider, computed mix, add estimate, open tray |
| `OrderDrawer` | `cart`, handlers, `open` | Dialog with backdrop, line steppers, remove, details fields, subtotal, WhatsApp, copy |
| `Contact` / `Footer` | none | Same contact data as Header; map opens in new tab |

## Interaction rules

- **Add to tray:** adds quantity for selected pack; shows toast `"<Brand> <Label> × qty added to order tray"`; header badge updates; button reads `"Added"` for about 1.4 seconds.
- **Tray drawer:** opens from header, mobile bar or after "Add estimate to tray". Closes on X, backdrop click and Escape. Page scroll locks while open. Focus moves to close button on open.
- **WhatsApp:** `https://wa.me/<whatsapp>?text=<encoded message>` opens in a new tab. Message starts with `Assalam-o-Alaikum, Quetta Ice Depot!` and ends with a request to confirm availability and final rate.
- **Copy:** copies the same message; button text becomes `Copied` for about 1.6 seconds.
- **Empty tray:** shows an empty-state message, no WhatsApp/copy buttons, and a button that closes the drawer and scrolls to `#drinks`.
- **Estimator:** slider plus minus buttons at 50/1000 limits; "Add estimate to tray" merges quantities and opens the drawer.
- **Reduced motion:** marquee stops, transitions become near-instant, smooth scrolling becomes auto.

## Visual contract

- Palette: `--ink #06141D`, `--ink-2 #0C2231`, `--ice #BFEFFF`, `--ice-strong #77D8F7`, `--frost #F2F9FC`, `--marigold #FFC928`, `--paper #FFFFFF`.
- Display font: Anton, uppercase. Body font: Manrope. Urdu accent: Noto Nastaliq Urdu.
- Large radii (`28–36px`) only on major panels and product windows; controls use pill radii.
- One strong display moment: the hero headline + ice window. Other sections stay calmer.
- No stock "happy people" photos; the product itself is the hero.
