import { ArrowDown, ArrowRight, Check, Snowflake } from 'lucide-react';
import { ALL_PACKS } from '../data/products';

const LINEUP = [
  { src: '/images/products/7up-150.webp', alt: '7UP 1.5 litre bottle', className: 'lineup__item--7up' },
  { src: '/images/products/mirinda-150.webp', alt: 'Mirinda 1.5 litre bottle', className: 'lineup__item--mirinda' },
  { src: '/images/products/pepsi-150.webp', alt: 'Pepsi 1.5 litre bottle', className: 'lineup__item--pepsi' },
  { src: '/images/products/colanext-150.webp', alt: 'Cola Next 1.5 litre bottle', className: 'lineup__item--cola' },
  { src: '/images/products/sting-gold-500.webp', alt: 'Sting Gold Rush 500ml bottle', className: 'lineup__item--sting' },
];

export default function Hero() {
  const packCount = ALL_PACKS.length;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-icon" aria-hidden="true">
              <Snowflake size={13} strokeWidth={2.8} />
            </span>
            Cold drink agency · PECHS, Karachi
          </p>

          <h1 className="hero__title" id="hero-title">
            <span className="hero__title-line">Thanda full.</span>
            <span className="hero__title-line hero__title-line--outline">Function full.</span>
          </h1>

          <p className="hero__urdu" lang="ur" dir="rtl">
            شادی ہو یا دعوت، ٹھنڈک پوری۔
          </p>

          <p className="hero__lead">
            Pepsi, 7UP, Mirinda, Sting, Cola Next, Fizup aur Creature —{' '}
            <strong>har brand, har size</strong>, single piece ya poora case. Marriage halls aur bari
            family functions ke liye chilled supply, aap ke venue tak.
          </p>

          <div className="hero__actions">
            <a className="btn btn--primary btn--large" href="#drinks">
              Drinks &amp; prices
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost btn--large" href="#planner">
              Estimate my function
              <ArrowDown size={17} aria-hidden="true" />
            </a>
          </div>

          <ul className="hero__trust" aria-label="Supply highlights">
            <li>
              <Check size={15} strokeWidth={3} aria-hidden="true" /> 7 brands
            </li>
            <li>
              <Check size={15} strokeWidth={3} aria-hidden="true" /> {packCount} pack options
            </li>
            <li>
              <Check size={15} strokeWidth={3} aria-hidden="true" /> Single piece ya case
            </li>
          </ul>
        </div>

        <div className="hero__stage">
          <div className="ice-window">
            <div className="ice-window__bar">
              <span className="ice-window__brand">
                <Snowflake size={14} strokeWidth={2.6} aria-hidden="true" />
                Quetta Ice Depot
              </span>
              <span className="ice-window__tag">Chilled supply</span>
            </div>

            <div className="lineup" role="img" aria-label="Lineup of Pepsi, 7UP, Mirinda, Cola Next and Sting bottles">
              {LINEUP.map((item, index) => (
                <img
                  key={item.src}
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  className={`lineup__item ${item.className}`}
                  style={{ '--i': index }}
                  width="360"
                  height="620"
                  decoding="async"
                />
              ))}
              <span className="lineup__ring" aria-hidden="true" />
              <span className="lineup__shelf" aria-hidden="true" />
            </div>

            <div className="ice-window__sticker" aria-hidden="true">
              <span>Single piece</span>
              <em>ya poora case</em>
            </div>

            <div className="ice-window__pill" aria-hidden="true">
              <span className="ice-window__pill-dot" />
              Halls &amp; dawats ke liye ready
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
