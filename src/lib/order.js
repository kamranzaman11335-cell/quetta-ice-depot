import { PACK_BY_ID } from '../data/products';
import { BUSINESS } from '../data/site';
import { formatPKR } from './format';

const ceilDiv = (value, divisor) => Math.ceil(value / divisor);

/**
 * Estimate a function drinks mix.
 * 2 glasses per guest, 7 glasses per 1.5L bottle, 1 can per 250ml serve.
 * Sting is suggested at roughly one can per five guests.
 */
export function buildEstimate(guests) {
  const glasses = guests * 2;
  const stingCans = ceilDiv(guests, 5);
  const colaBottles = ceilDiv(glasses * 0.4, 7);
  const sevenUpBottles = ceilDiv(glasses * 0.25, 7);
  const mirindaBottles = ceilDiv(glasses * 0.2, 7);

  const plan = [
    { packId: 'colanext-150', qty: colaBottles, role: 'Cola' },
    { packId: '7up-150', qty: sevenUpBottles, role: 'Lemon-lime' },
    { packId: 'mirinda-150', qty: mirindaBottles, role: 'Orange' },
    { packId: 'sting-250', qty: stingCans, role: 'Energy' },
  ];

  const lines = plan.map((item) => {
    const pack = PACK_BY_ID[item.packId];
    return {
      ...item,
      pack,
      brandName: pack.brandName,
      label: pack.label,
      price: pack.price,
      lineTotal: pack.price * item.qty,
    };
  });

  return {
    guests,
    glasses,
    lines,
    total: lines.reduce((sum, line) => sum + line.lineTotal, 0),
  };
}

export function splitCase(qty, caseSize = 6) {
  const cases = Math.floor(qty / caseSize);
  const loose = qty % caseSize;
  if (cases && loose) return `${cases} case${cases > 1 ? 's' : ''} of ${caseSize} + ${loose} loose`;
  if (cases) return `${cases} case${cases > 1 ? 's' : ''} of ${caseSize}`;
  return `${loose} loose`;
}

export function buildOrderMessage({ lines, details, subtotal }) {
  const rows = lines.map(
    (line, index) =>
      `${index + 1}. ${line.brandName} — ${line.label} × ${line.qty} = ${formatPKR(line.lineTotal)}`,
  );

  const detailRows = [];
  if (details.name.trim()) detailRows.push(`Name: ${details.name.trim()}`);
  if (details.eventType) detailRows.push(`Event: ${details.eventType}`);
  if (details.date) detailRows.push(`Date: ${details.date}`);
  if (details.venue.trim()) detailRows.push(`Venue / area: ${details.venue.trim()}`);
  if (String(details.guests).trim()) detailRows.push(`Guests: ${String(details.guests).trim()}`);

  return [
    `Assalam-o-Alaikum, ${BUSINESS.name}!`,
    '',
    'Main ye cold drink order confirm karna chahta hoon:',
    '',
    ...rows,
    '',
    `Estimated total: ${formatPKR(subtotal)}`,
    ...(detailRows.length ? ['', 'Function details:', ...detailRows] : []),
    '',
    'Prices indicative hain. Please availability, final rate aur delivery confirm kar dein. Shukriya!',
  ].join('\n');
}

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}
