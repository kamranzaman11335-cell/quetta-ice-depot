# Research decisions

## Decision: Brand/size picker cards instead of a flat SKU grid
- **Rationale:** 40+ SKUs in a flat grid is noisy on a phone. Seven brand cards let a visitor pick a brand, then switch size in one tap; price and image update in place. Cases are mixed into the same selector so single-piece and bulk are equally visible.
- **Alternatives considered:** a dense price table (fast to scan but weak visual impact), separate single/case tabs (hides half the range), one card per SKU (too many cards).

## Decision: Custom CSS instead of Tailwind or a component kit
- **Rationale:** a distinctive visual system needs specific typography, art direction and composition. Custom CSS keeps the bundle small and avoids fighting a framework for the hero and product windows.
- **Alternatives considered:** Tailwind utility classes, shadcn/ui, Bootstrap. All were rejected as template-looking and slower to tune.

## Decision: Dark-ink hero, ice and marigold palette
- **Rationale:** the business sells cold drinks for weddings and functions. A midnight-ink stage makes icy blue and product colour pop, while marigold brings the celebration and wedding-hall feeling. It avoids the common cream-and-serif and generic SaaS looks.
- **Alternatives considered:** all-white grocery look (reads as a pharmacy), warm cream + orange (generic AI look), single red brand colour (too narrow for seven brands).

## Decision: Product photos blended into tinted windows
- **Rationale:** retailer photos have white backgrounds. Placing them on a soft brand tint with `mix-blend-mode: multiply` makes them look like cut-outs without extra editing work.
- **Alternatives considered:** manually removing backgrounds from 35 images (slow), placing all images on white cards (flat look), hotlinking remote images (fragile and slow).

## Decision: Prices from Naheed.pk primary, Daraz/Carrefour secondary
- **Rationale:** Naheed listings were consistent and clearly dated in the current crawl; Daraz/Carrefour filled gaps (7UP 500ml, Cola Next/Fizup 2.25L, case cartons). All are indicative retail rates, not wholesale quotes.
- **Alternatives considered:** guessing single prices, omitting cases, using only one retailer and losing sizes. The user asked for current market prices and all sizes, so a clear "indicative" disclaimer is the honest middle ground.
- **Examples checked:** Pepsi 345ml Rs 65, 500ml Rs 112, 1.5L Rs 186, 2.25L Rs 228, 250ml can Rs 112; 7UP 500ml Rs 110, 1.5L Rs 186, 2.25L Rs 228; Mirinda 500ml Rs 112; Sting 250ml can Rs 120, 300ml Rs 80, 500ml Rs 130; Cola Next 300ml Rs 60, 500ml Rs 75, 1.5L Rs 170; Fizup 300ml Rs 60, 500ml Rs 80, 1.5L Rs 170, 2.25L Rs 220.

## Decision: WhatsApp order message instead of checkout
- **Rationale:** Pakistani cold-drink agencies confirm stock, rate and delivery on WhatsApp/phone. A backend would add cost and maintenance without matching how the business sells.
- **Alternatives considered:** form-to-email backend, payment gateway. Both are out of scope for this static site.

## Decision: Original SVG illustrations for Creature
- **Rationale:** no usable public packshot was found and image generation was busy. Clean SVG cans/bottles in the brand's energetic black-and-lime direction keep the catalogue complete and honest; they are marked as illustrative in docs.
- **Alternatives considered:** leaving a broken image, using a generic energy-drink photo, copying an unrelated brand.

## Decision: Guest estimator formula
- **Rationale:** 2 glasses per guest is a safe starting point; a 1.5L bottle gives about 7 glasses; a 250ml can serves one glass. Energy drinks are counted at roughly one can per five guests. Results are rounded up and labelled as estimates.
- **Alternatives considered:** fixed packages per 100 guests (less flexible), asking users to do math (bad experience).
