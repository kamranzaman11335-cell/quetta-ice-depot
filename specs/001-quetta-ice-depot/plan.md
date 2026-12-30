# Implementation plan: Quetta Ice Depot website

Feature: `001-quetta-ice-depot` · Plan date: 2026-12-29

## Summary and tech context

- **Language:** JavaScript (ES modules), JSX.
- **Framework:** React + Vite.
- **Libraries:** `lucide-react` for UI icons. No UI kit, no CSS framework.
- **Styling:** hand-written CSS in `src/styles.css` with custom properties.
- **Storage:** none. Tray state lives in React state; clipboard is used for "Copy order list".
- **Images:** local files under `public/images/products/`; original SVG illustrations for Creature.
- **Target:** static single-page site, deployable to any static host (Vercel, Netlify, GitHub Pages).
- **Fonts:** Google Fonts: Anton (display), Manrope (body), Noto Nastaliq Urdu (one short Urdu line).

## Constitution check

| Rule | How the design obeys it |
| --- | --- |
| Sell the supply | Hero, Why Us, events planner, process and FAQ all address halls, caterers and family hosts. |
| One counter, every brand and size | Seven brand cards, size selectors, case options, single filterable catalogue. |
| Honest editable prices | All prices in `src/data/products.js`; visible "indicative prices" disclaimer near catalogue and footer. |
| Mobile-first and fast | Custom CSS starts from a single column; images are local; no heavy animation library. |
| Clear next step | Add-to-tray on every card, persistent tray button, calculator CTA, WhatsApp and call actions. |
| Accessible | Semantic sections, labelled controls, native buttons, focus styles, Escape-to-close, reduced motion. |
| Spec before code | This plan and `tasks.md` are written before app code; tasks are marked as completed. |

No rule is violated.

## Project structure

```text
.specify/memory/constitution.md
specs/001-quetta-ice-depot/
  spec.md
  plan.md
  research.md
  data-model.md
  contracts/ui-contract.md
  quickstart.md
  tasks.md
  checklists/requirements.md
CLAUDE.md
README.md
index.html
package.json
vite.config.js
public/favicon.svg
public/images/products/*.webp, *.svg
src/main.jsx
src/App.jsx
src/styles.css
src/data/site.js
src/data/products.js
src/lib/format.js
src/lib/order.js
src/components/Logo.jsx
src/components/Header.jsx
src/components/Hero.jsx
src/components/BrandMarquee.jsx
src/components/WhyUs.jsx
src/components/Catalog.jsx
src/components/ProductCard.jsx
src/components/EventPlanner.jsx
src/components/Process.jsx
src/components/Faq.jsx
src/components/Contact.jsx
src/components/Footer.jsx
src/components/OrderDrawer.jsx
```

## Phase 0 — research decisions

See `research.md`. Key decisions:
- Use a custom dark-ink + ice-blue + marigold palette instead of a white template.
- Use product "windows" with soft brand tints and `mix-blend-mode: multiply` so white-background retailer photos sit cleanly on the page.
- Use brand/size selection inside seven brand cards instead of 40 separate cards.
- Use a static WhatsApp deep link; no backend or payment gateway.

## Phase 1 — design and contracts

- `data-model.md` defines Brand, Pack, TrayLine, FunctionDetails and Estimate.
- `contracts/ui-contract.md` defines section order, component responsibilities and interaction rules.
- `quickstart.md` gives install, run and check steps.

## Phase 2 — implementation steps

1. Scaffold Vite + React, fonts, global tokens, reset and responsive base.
2. Add business config and product data for all seven brands and sizes.
3. Build Header, Hero, Marquee, Why Us.
4. Build Catalog and ProductCard with filters, size selection and add-to-tray.
5. Build EventPlanner with guest estimator and add-estimate action.
6. Build OrderDrawer with line controls, event fields, WhatsApp message and copy action.
7. Build Process, FAQ, Contact, Footer.
8. Add responsive rules, reduced motion and focus states.
9. Run build, preview and 360/768/1280 checks; fix issues; mark tasks done.

## Open questions

- Final wholesale case rates and delivery charges — `NEEDS CONFIRMATION`, currently indicative retail.
- Real Creature packshots and exact Creature range — `NEEDS CONFIRMATION`, currently original illustrations and two assumed sizes.
