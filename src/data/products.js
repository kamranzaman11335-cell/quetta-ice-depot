// All prices are indicative retail market prices in PKR, checked on 29 Dec 2026.
// Single-piece rates come from Naheed.pk listings. Gaps and some case cartons come
// from Daraz / Carrefour listings. These are NOT wholesale quotations.
// To update a rate, edit the price below and update PRICE_CHECKED.

export const PRICE_CHECKED = '29 Dec 2026';

export const BRANDS = [
  {
    id: 'pepsi',
    name: 'Pepsi',
    tagline: 'Karachi ki har dawat ka pehla naam.',
    accent: '#0B4EA2',
    soft: '#E8F1FF',
    defaultPack: 'pepsi-150',
    packs: [
      { id: 'pepsi-250', short: '250ml can', label: '250ml Can', kind: 'single', price: 112, unit: 'per can', image: '/images/products/pepsi-250.webp', note: 'Chilled can' },
      { id: 'pepsi-345', short: '345ml', label: '345ml PET', kind: 'single', price: 65, unit: 'per bottle', image: '/images/products/pepsi-345.webp', note: 'Pocket size' },
      { id: 'pepsi-500', short: '500ml', label: '500ml PET', kind: 'single', price: 112, unit: 'per bottle', image: '/images/products/pepsi-500.webp', note: 'Most ordered' },
      { id: 'pepsi-150', short: '1.5L', label: '1.5L PET', kind: 'single', price: 186, unit: 'per bottle', image: '/images/products/pepsi-150.webp', note: 'Function favourite' },
      { id: 'pepsi-225', short: '2.25L', label: '2.25L PET', kind: 'single', price: 228, unit: 'per bottle', image: '/images/products/pepsi-225.webp', note: 'Big table share' },
      { id: 'pepsi-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 1339, unit: 'per case of 12 bottles', image: '/images/products/pepsi-case-500.webp', note: 'Ready for halls' },
      { id: 'pepsi-case-150', short: 'Case · 1.5L × 6', label: 'Case · 1.5L × 6', kind: 'case', price: 1116, unit: 'per case of 6 bottles', image: '/images/products/pepsi-case-150.webp', note: 'Best for dawats' },
      { id: 'pepsi-case-225', short: 'Case · 2.25L × 4', label: 'Case · 2.25L × 4', kind: 'case', price: 911, unit: 'per case of 4 bottles', image: '/images/products/pepsi-225.webp', note: 'Jumbo case' },
    ],
  },
  {
    id: '7up',
    name: '7UP',
    tagline: 'Lemon freshness, biryani ke baad zaroori.',
    accent: '#087A36',
    soft: '#E7F7EC',
    defaultPack: '7up-150',
    packs: [
      { id: '7up-250', short: '250ml can', label: '250ml Can', kind: 'single', price: 112, unit: 'per can', image: '/images/products/7up-250.webp', note: 'Chilled can' },
      { id: '7up-345', short: '345ml', label: '345ml PET', kind: 'single', price: 65, unit: 'per bottle', image: '/images/products/7up-345.webp', note: 'Pocket size' },
      { id: '7up-500', short: '500ml', label: '500ml PET', kind: 'single', price: 110, unit: 'per bottle', image: '/images/products/7up-500.webp', note: 'Lemon fresh' },
      { id: '7up-150', short: '1.5L', label: '1.5L PET', kind: 'single', price: 186, unit: 'per bottle', image: '/images/products/7up-150.webp', note: 'Function favourite' },
      { id: '7up-225', short: '2.25L', label: '2.25L PET', kind: 'single', price: 228, unit: 'per bottle', image: '/images/products/7up-225.webp', note: 'Big table share' },
      { id: '7up-free-150', short: '7UP Free 1.5L', label: '7UP Free · 1.5L PET', kind: 'single', price: 205, unit: 'per bottle', image: '/images/products/7up-free-150.webp', note: 'Zero sugar' },
      { id: '7up-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 1165, unit: 'per case of 12 bottles', image: '/images/products/7up-case-500.webp', note: 'Hall carton' },
      { id: '7up-case-150', short: 'Case · 1.5L × 6', label: 'Case · 1.5L × 6', kind: 'case', price: 1116, unit: 'per case of 6 bottles', image: '/images/products/7up-150.webp', note: 'Best for dawats' },
      { id: '7up-case-225', short: 'Case · 2.25L × 4', label: 'Case · 2.25L × 4', kind: 'case', price: 850, unit: 'per case of 4 bottles', image: '/images/products/7up-225.webp', note: 'Jumbo case' },
    ],
  },
  {
    id: 'mirinda',
    name: 'Mirinda',
    tagline: 'Orange fizz jo bachon aur baron ko ek saath pasand.',
    accent: '#C9490B',
    soft: '#FFF0E4',
    defaultPack: 'mirinda-150',
    packs: [
      { id: 'mirinda-250', short: '250ml can', label: '250ml Can', kind: 'single', price: 112, unit: 'per can', image: '/images/products/mirinda-250.webp', note: 'Chilled can' },
      { id: 'mirinda-345', short: '345ml', label: '345ml PET', kind: 'single', price: 65, unit: 'per bottle', image: '/images/products/mirinda-345.webp', note: 'Pocket size' },
      { id: 'mirinda-500', short: '500ml', label: '500ml PET', kind: 'single', price: 112, unit: 'per bottle', image: '/images/products/mirinda-500.webp', note: "Kids' favourite" },
      { id: 'mirinda-150', short: '1.5L', label: '1.5L PET', kind: 'single', price: 186, unit: 'per bottle', image: '/images/products/mirinda-150.webp', note: 'Function favourite' },
      { id: 'mirinda-225', short: '2.25L', label: '2.25L PET', kind: 'single', price: 228, unit: 'per bottle', image: '/images/products/mirinda-225.webp', note: 'Big table share' },
      { id: 'mirinda-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 1339, unit: 'per case of 12 bottles', image: '/images/products/mirinda-case-500.webp', note: 'Ready for halls' },
      { id: 'mirinda-case-150', short: 'Case · 1.5L × 6', label: 'Case · 1.5L × 6', kind: 'case', price: 1116, unit: 'per case of 6 bottles', image: '/images/products/mirinda-case-150.webp', note: 'Best for dawats' },
      { id: 'mirinda-case-225', short: 'Case · 2.25L × 4', label: 'Case · 2.25L × 4', kind: 'case', price: 911, unit: 'per case of 4 bottles', image: '/images/products/mirinda-case-225.webp', note: 'Jumbo case' },
    ],
  },
  {
    id: 'sting',
    name: 'Sting',
    tagline: 'Late-night mehndi aur dance floor ka fuel.',
    accent: '#C8102E',
    soft: '#FFECEF',
    defaultPack: 'sting-berry-500',
    packs: [
      { id: 'sting-250', short: '250ml can', label: '250ml Can · Berry Blast', kind: 'single', price: 120, unit: 'per can', image: '/images/products/sting-250.webp', note: 'One-can energy' },
      { id: 'sting-300', short: '300ml', label: '300ml PET · Berry Blast', kind: 'single', price: 80, unit: 'per bottle', image: '/images/products/sting-300.webp', note: 'Quick chill' },
      { id: 'sting-berry-500', short: '500ml Berry', label: '500ml PET · Berry Blast', kind: 'single', price: 130, unit: 'per bottle', image: '/images/products/sting-berry-500.webp', note: 'Late-night favourite' },
      { id: 'sting-gold-500', short: '500ml Gold', label: '500ml PET · Gold Rush', kind: 'single', price: 130, unit: 'per bottle', image: '/images/products/sting-gold-500.webp', note: 'Gold flavour' },
      { id: 'sting-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 1490, unit: 'per case of 12 bottles', image: '/images/products/sting-berry-500.webp', note: 'Mix flavours on request' },
    ],
  },
  {
    id: 'cola-next',
    name: 'Cola Next',
    tagline: 'Full cola taste, budget-friendly case.',
    accent: '#9B1B30',
    soft: '#F8EAE8',
    defaultPack: 'colanext-150',
    packs: [
      { id: 'colanext-250', short: '250ml can', label: '250ml Can', kind: 'single', price: 90, unit: 'per can', image: '/images/products/colanext-250.webp', note: 'Budget can' },
      { id: 'colanext-300', short: '300ml', label: '300ml PET', kind: 'single', price: 60, unit: 'per bottle', image: '/images/products/colanext-300.webp', note: 'Pocket price' },
      { id: 'colanext-500', short: '500ml', label: '500ml PET', kind: 'single', price: 75, unit: 'per bottle', image: '/images/products/colanext-500.webp', note: 'Everyday cola' },
      { id: 'colanext-150', short: '1.5L', label: '1.5L PET', kind: 'single', price: 170, unit: 'per bottle', image: '/images/products/colanext-150.webp', note: 'Dawat favourite' },
      { id: 'colanext-225', short: '2.25L', label: '2.25L PET', kind: 'single', price: 220, unit: 'per bottle', image: '/images/products/colanext-225.webp', note: 'Jumbo bottle' },
      { id: 'colanext-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 900, unit: 'per case of 12 bottles', image: '/images/products/colanext-500.webp', note: 'Budget case' },
      { id: 'colanext-case-150', short: 'Case · 1.5L × 6', label: 'Case · 1.5L × 6', kind: 'case', price: 1099, unit: 'per case of 6 bottles', image: '/images/products/colanext-case-150.webp', note: 'Party pack' },
      { id: 'colanext-case-225', short: 'Case · 2.25L × 4', label: 'Case · 2.25L × 4', kind: 'case', price: 800, unit: 'per case of 4 bottles', image: '/images/products/colanext-case-225.webp', note: 'Jumbo case' },
    ],
  },
  {
    id: 'fizup',
    name: 'Fizup',
    tagline: 'Light, fizzy aur refreshing — lemon masala.',
    accent: '#0A6F6B',
    soft: '#E4F6F2',
    defaultPack: 'fizup-150',
    packs: [
      { id: 'fizup-250', short: '250ml can', label: '250ml Can', kind: 'single', price: 90, unit: 'per can', image: '/images/products/fizup-250.webp', note: 'Budget can' },
      { id: 'fizup-300', short: '300ml', label: '300ml PET', kind: 'single', price: 60, unit: 'per bottle', image: '/images/products/fizup-300.webp', note: 'Pocket price' },
      { id: 'fizup-500', short: '500ml', label: '500ml PET', kind: 'single', price: 80, unit: 'per bottle', image: '/images/products/fizup-500.webp', note: 'Light & fizzy' },
      { id: 'fizup-100', short: '1L', label: '1L PET', kind: 'single', price: 130, unit: 'per bottle', image: '/images/products/fizup-100.webp', note: 'Family table' },
      { id: 'fizup-150', short: '1.5L', label: '1.5L PET', kind: 'single', price: 170, unit: 'per bottle', image: '/images/products/fizup-150.webp', note: 'Dawat favourite' },
      { id: 'fizup-225', short: '2.25L', label: '2.25L PET', kind: 'single', price: 220, unit: 'per bottle', image: '/images/products/fizup-225.webp', note: 'Jumbo bottle' },
      { id: 'fizup-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 960, unit: 'per case of 12 bottles', image: '/images/products/fizup-500.webp', note: 'Budget case' },
      { id: 'fizup-case-150', short: 'Case · 1.5L × 6', label: 'Case · 1.5L × 6', kind: 'case', price: 1020, unit: 'per case of 6 bottles', image: '/images/products/fizup-150.webp', note: 'Party pack' },
      { id: 'fizup-case-225', short: 'Case · 2.25L × 4', label: 'Case · 2.25L × 4', kind: 'case', price: 880, unit: 'per case of 4 bottles', image: '/images/products/fizup-225.webp', note: 'Jumbo case' },
    ],
  },
  {
    id: 'creature',
    name: 'Creature',
    tagline: 'Energy ka naya josh, can se bottle tak.',
    accent: '#357A17',
    soft: '#EEF7E3',
    defaultPack: 'creature-500',
    packs: [
      { id: 'creature-250', short: '250ml can', label: '250ml Can', kind: 'single', price: 100, unit: 'per can', image: '/images/products/creature-250.svg', note: 'Energy in a can' },
      { id: 'creature-500', short: '500ml', label: '500ml PET', kind: 'single', price: 140, unit: 'per bottle', image: '/images/products/creature-500.svg', note: 'Long shift fuel' },
      { id: 'creature-case-500', short: 'Case · 500ml × 12', label: 'Case · 500ml × 12', kind: 'case', price: 1680, unit: 'per case of 12 bottles', image: '/images/products/creature-500.svg', note: 'Full-case energy' },
    ],
  },
].map((brand) => ({
  ...brand,
  packs: brand.packs.map((pack) => ({
    ...pack,
    brandId: brand.id,
    brandName: brand.name,
    accent: brand.accent,
    soft: brand.soft,
  })),
}));

export const ALL_PACKS = BRANDS.flatMap((brand) => brand.packs);

export const PACK_BY_ID = Object.fromEntries(ALL_PACKS.map((pack) => [pack.id, pack]));
