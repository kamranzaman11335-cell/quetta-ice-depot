import { Snowflake } from 'lucide-react';
import { BRANDS } from '../data/products';

export default function BrandMarquee() {
  const names = BRANDS.map((brand) => brand.name);

  return (
    <div className="marquee" aria-label="Brands we supply">
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy} aria-hidden={copy === 1 ? 'true' : undefined}>
            {names.map((name) => (
              <span className="marquee__item" key={`${copy}-${name}`}>
                {name}
                <Snowflake size={18} strokeWidth={2.6} aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
