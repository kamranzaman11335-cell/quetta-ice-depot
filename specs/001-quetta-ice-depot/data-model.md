# Data model

## Business (`src/data/site.js`)

| Field | Type | Rule |
| --- | --- | --- |
| name | string | `Quetta Ice Depot` |
| tagline | string | `Cold Drink Agency` |
| phoneDisplay | string | Owner-confirmed call number `+92 340 2042817` |
| phoneHref | string | `tel:+923402042817` |
| whatsapp | string | `923402042817`, digits only with country code, used in `wa.me` links |
| address | string | `V3C5+JHV, Noor Masjid Rd, Block 2 P.E.C.H.S., Karachi` |
| mapUrl | string | Google Maps search URL for the address |
| hours | string | Owner-confirmed `Open daily · 9:00 AM – 11:00 PM` |

## Brand (`BRANDS[]` in `src/data/products.js`)

| Field | Type | Rule |
| --- | --- | --- |
| id | string | Unique lowercase slug, e.g. `pepsi`, `7up`, `cola-next` |
| name | string | Display name |
| tagline | string | One short Roman Urdu line |
| accent | string | Strong brand colour for chips/accents |
| soft | string | Very light brand tint for the product window |
| image | string | Default image path |
| packs | Pack[] | At least one pack; ordered from small single to large/case |

Validation: all seven required ids exist; every pack id is globally unique.

## Pack (SKU)

| Field | Type | Rule |
| --- | --- | --- |
| id | string | Globally unique, e.g. `pepsi-150`, `pepsi-case-500` |
| label | string | Human label, e.g. `1.5L PET`, `Case · 500ml × 12` |
| kind | `single` or `case` | Drives unit wording and badge |
| price | number | Whole PKR, indicative, greater than zero |
| unit | string | e.g. `per piece`, `per case of 12 bottles` |
| image | string | Absolute public path |
| note | string | Optional short clue, e.g. `Party favourite` |

Validation: price must be a positive integer; kind must be `single` or `case`; image file must exist.

## TrayLine

- Derived from `cart` object: `{ [packId]: quantity }`.
- Quantity is an integer from 1 to 99.
- Line total = `price × quantity`.
- Subtotal = sum of all line totals.
- Adding an existing pack merges quantities, capped at 99.

## FunctionDetails

| Field | Type | Rule |
| --- | --- | --- |
| name | string | Optional customer name |
| eventType | string | Optional select: Shaadi / Walima, Mehndi / Mayun, Aqiqah / Birthday, Family Dawat, Other |
| date | string | Optional date input |
| venue | string | Optional hall / area |
| guests | string | Optional number of guests |

Details are only used to build the WhatsApp message and copy text. They are never stored or sent to a server.

## Estimate

Input: `guests` integer from 50 to 1000, step 10, default 200.

- `glasses = guests × 2`
- `stingCans = ceil(guests / 5)`
- `colaBottles = ceil((glasses × 0.40) / 7)`
- `sevenUpBottles = ceil((glasses × 0.25) / 7)`
- `mirindaBottles = ceil((glasses × 0.20) / 7)`
- `casesOf6(n) = floor(n / 6)`, `loose(n) = n % 6`
- Estimate total = sum of suggested pack price × quantity.
- Output is always labelled "estimate only".
