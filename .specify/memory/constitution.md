# Quetta Ice Depot Website Constitution

Version: 1.0.0 · Ratified: 2026-12-29

## Core principles

### 1. Sell the supply, not just the soft drinks
The site MUST show that Quetta Ice Depot supplies complete drink requirements for marriage halls and large family functions in Karachi. Every section MUST speak to an event organizer, caterer or family host.

### 2. One counter for every brand and every size
The catalogue MUST include Pepsi, 7UP, Mirinda, Sting, Cola Next, Fizup and Creature. Each brand MUST show every size that is commonly sold in Karachi, and MUST show the difference between a single piece and a full case.

### 3. Honest, editable prices
Prices MUST be marked as indicative market prices until the agency confirms a final rate. Prices MUST live in one data file so the owner can update them in minutes. The site MUST NOT promise a fixed price or delivery time.

### 4. Mobile-first and fast
Most customers will open the site on a phone from WhatsApp or Google Maps. The site MUST work from 360px wide and MUST load product images locally. No layout shift or horizontal scroll is allowed.

### 5. Clear next step on every screen
Every major section MUST give the visitor a simple path to add drinks to an order tray or send the order on WhatsApp. The order tray MUST work without a backend or a login.

### 6. Accessible by default
The site MUST use semantic HTML, visible keyboard focus, readable contrast, labelled controls and reduced-motion support. The order drawer MUST trap attention, close with Escape and restore focus.

### 7. Spec before code
Changes to customer-facing behaviour MUST start in `specs/001-quetta-ice-depot/spec.md`, then move to `plan.md`, `tasks.md` and code. Completed tasks MUST be marked in `tasks.md`.

## Governance

- The constitution is reviewed at the start of every feature.
- Version changes follow semantic versioning: major for a removed rule, minor for a new rule, patch for wording.
- The builder checks every task against the spec and records failed checks in the final report.
