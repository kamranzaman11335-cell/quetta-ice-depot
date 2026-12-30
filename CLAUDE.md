# Quetta Ice Depot website — builder rules

- Read `.specify/memory/constitution.md` and `specs/001-quetta-ice-depot/spec.md` before changing customer-facing behaviour.
- Tech: React + Vite + plain CSS + lucide-react. Do not add a UI kit or backend without a spec change.
- Mobile-first. Check 360px, 768px and 1280px. No horizontal scroll.
- Prices and packs live only in `src/data/products.js`. Contact details live only in `src/data/site.js`.
- Use the owner-confirmed call and WhatsApp number `+92 340 2042817` and daily hours `9:00 AM – 11:00 PM` from `src/data/site.js`. Do not change them without owner confirmation.
- Prices are indicative; keep the disclaimer visible near the catalogue and in the footer.
- Keep product images local in `public/images/products/`. Do not hotlink retailer images in the app.
- No secrets, no analytics, no forms that post to a server.
- Use semantic HTML, labelled controls, visible focus and reduced-motion support.
- After changes run `npm run build` and update `specs/001-quetta-ice-depot/tasks.md`.
