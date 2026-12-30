# Tasks: Quetta Ice Depot cold drink agency website

Feature: `001-quetta-ice-depot` · All tasks completed on 2026-12-29.

## Phase 1 — Setup

- [X] T001 Create Vite + React project and install `lucide-react` in `package.json`
- [X] T002 Add dev/build/preview scripts and Vite config in `vite.config.js`
- [X] T003 Add fonts, meta tags and favicon references in `index.html`, `public/favicon.svg`
- [X] T004 Add `.gitignore` and `CLAUDE.md` project rules

## Phase 2 — Foundational

- [X] T005 Write constitution in `.specify/memory/constitution.md`
- [X] T006 Write spec, plan, research, data model, UI contract, quickstart and checklist in `specs/001-quetta-ice-depot/`
- [X] T007 Download and trim local product photos into `public/images/products/`
- [X] T008 Create original Creature can and bottle SVG packshots in `public/images/products/creature-250.svg` and `creature-500.svg`
- [X] T009 Add business details, navigation, event content and areas in `src/data/site.js`
- [X] T010 Add seven brands, all pack sizes and indicative prices in `src/data/products.js`
- [X] T011 Add formatting, estimate formula, order message and WhatsApp URL helpers in `src/lib/format.js` and `src/lib/order.js`

## Phase 3 — US1: Event organizer checks the range

- [X] T012 Build sticky header with nav, phone, tray count and mobile menu in `src/components/Header.jsx` and `src/components/Logo.jsx`
- [X] T013 Build hero with headline, Urdu line, trust points and product ice window in `src/components/Hero.jsx`
- [X] T014 Build brand marquee in `src/components/BrandMarquee.jsx`
- [X] T015 Build Why Us bento section in `src/components/WhyUs.jsx`
- [X] T016 Build filterable catalogue and seven brand cards in `src/components/Catalog.jsx` and `src/components/ProductCard.jsx`
- [X] T017 Verify brand filter, size selection, case pricing and image swap in the preview

## Phase 4 — US2: Customer builds and sends an order

- [X] T018 Add tray state, add/merge logic, subtotal and toast in `src/App.jsx`
- [X] T019 Build order drawer with line steppers, remove, clear and empty state in `src/components/OrderDrawer.jsx`
- [X] T020 Add optional function details form in `src/components/OrderDrawer.jsx`
- [X] T021 Add WhatsApp order link and copy order list with feedback in `src/App.jsx` and `src/components/OrderDrawer.jsx`
- [X] T022 Add Escape close, body scroll lock, focus on close button, focus trap and focus restore in `src/components/OrderDrawer.jsx` and `src/App.jsx`
- [X] T023 Add mobile order bar when tray has items in `src/App.jsx`
- [X] T024 Verify add-to-tray, subtotal, copy state, WhatsApp message text and Escape close in the preview

## Phase 5 — US3: Host estimates quantity for guests

- [X] T025 Build function use-case notes and guest estimator in `src/components/EventPlanner.jsx`
- [X] T026 Wire "Add estimate to tray" to merge suggested packs and open the drawer in `src/App.jsx`
- [X] T027 Verify 200-guest and 250-guest estimates, totals and tray merge in the preview

## Phase 6 — US4: Visitor contacts or finds the depot

- [X] T028 Build process steps in `src/components/Process.jsx`
- [X] T029 Build FAQ accordion in `src/components/Faq.jsx`
- [X] T030 Build contact section with address, map link, hours, phone and WhatsApp in `src/components/Contact.jsx`
- [X] T031 Build footer with disclaimer in `src/components/Footer.jsx`
- [X] T032 Verify mobile menu open/close and anchor navigation in the preview

## Phase 7 — Polish and verification

- [X] T033 Write full responsive design system in `src/styles.css`
- [X] T034 Add reduced-motion rules and visible focus styles in `src/styles.css`
- [X] T035 Run `npm run build` and confirm exit code 0
- [X] T036 Check 360px, 390px, 768px, 1024px and 1440px widths for horizontal overflow
- [X] T037 Check hero, catalogue, planner, contact and drawer screenshots in the preview
- [X] T038 Write `README.md` with run steps, price update steps, business contact and image notes
- [X] T039 Mark tasks complete in `specs/001-quetta-ice-depot/tasks.md`
- [X] T040 Apply owner-confirmed call/WhatsApp number `+92 340 2042817` and daily hours `9:00 AM – 11:00 PM` to the site and docs; verify the build, tel link and WhatsApp links
- [X] T041 Commit the website and push it to the GitHub repository
- [X] T042 Convert product photos from JPG to 240px WebP so the full repo fits the GitHub integration upload limit; verify the build
- [X] T043 Set a legacy CSS build target so media queries stay `(max-width: ...)`, keep one product card per row on phones, and verify the built CSS
- [X] T044 Fix CSS import order so base rules load before responsive media queries: one column on phones, two columns on tablets/laptops under 1080px, three columns on desktop

## Dependencies

- T001–T006 must finish before component work.
- T009–T011 must finish before T013, T016 and T018.
- T018 must finish before T019–T024.
- T025–T026 depend on T011 and T018.
- T035–T037 run after all UI tasks.

## Parallel examples

- T012, T013, T014 and T015 touch separate files and can be built together.
- T028, T029, T030 and T031 touch separate files and can be built together.
- T036 and T037 are visual checks on the same preview and can run together.

## Implementation strategy

Build the core value first: hero + catalogue (US1), then the tray and WhatsApp flow (US2), then the guest estimator (US3), then trust/contact content (US4). Polish and verify across widths at the end.
