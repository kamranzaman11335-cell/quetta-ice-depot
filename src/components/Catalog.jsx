import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Snowflake } from 'lucide-react';
import { ALL_PACKS, BRANDS, PRICE_CHECKED } from '../data/products';
import ProductCard from './ProductCard';

const initialSelected = Object.fromEntries(
  BRANDS.map((brand) => [brand.id, brand.defaultPack || brand.packs[0].id]),
);
const initialQuantities = Object.fromEntries(BRANDS.map((brand) => [brand.id, 1]));

export default function Catalog({ onAdd }) {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(initialSelected);
  const [quantities, setQuantities] = useState(initialQuantities);
  const [justAdded, setJustAdded] = useState(null);
  const addedTimer = useRef(null);

  useEffect(() => () => clearTimeout(addedTimer.current), []);

  const shownBrands = useMemo(
    () => (filter === 'all' ? BRANDS : BRANDS.filter((brand) => brand.id === filter)),
    [filter],
  );

  const handleAdd = (brand, pack, quantity) => {
    onAdd(brand, pack, quantity);
    setQuantities((prev) => ({ ...prev, [brand.id]: 1 }));
    setJustAdded(pack.id);
    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => {
      setJustAdded((current) => (current === pack.id ? null : current));
    }, 1500);
  };

  return (
    <section className="section catalog" id="drinks" aria-labelledby="catalog-title">
      <div className="container">
        <div className="section-head section-head--split catalog__head">
          <div>
            <p className="kicker kicker--ink">Drinks &amp; prices</p>
            <h2 id="catalog-title">
              Aap ke function ka
              <br />
              <span className="text-ice">poora cold drink counter.</span>
            </h2>
          </div>
          <div className="price-note">
            <span className="price-note__icon" aria-hidden="true">
              <Snowflake size={18} strokeWidth={2.4} />
            </span>
            <p>
              <strong>Indicative prices.</strong> Market rates checked {PRICE_CHECKED}. Final rate,
              bulk discount aur delivery WhatsApp par confirm hongi.
            </p>
          </div>
        </div>

        <div className="filter-row" role="group" aria-label="Filter drinks by brand">
          <button
            type="button"
            className={`filter-pill${filter === 'all' ? ' is-active' : ''}`}
            aria-pressed={filter === 'all'}
            onClick={() => setFilter('all')}
          >
            All brands
            <span>{ALL_PACKS.length}</span>
          </button>
          {BRANDS.map((brand) => (
            <button
              key={brand.id}
              type="button"
              className={`filter-pill${filter === brand.id ? ' is-active' : ''}`}
              aria-pressed={filter === brand.id}
              style={{ '--dot': brand.accent }}
              onClick={() => setFilter(brand.id)}
            >
              <i className="filter-pill__dot" aria-hidden="true" />
              {brand.name}
              <span>{brand.packs.length}</span>
            </button>
          ))}
        </div>

        <div className={`catalog-grid${filter !== 'all' ? ' catalog-grid--single' : ''}`}>
          {shownBrands.map((brand) => (
            <ProductCard
              key={brand.id}
              brand={brand}
              selectedId={selected[brand.id]}
              quantity={quantities[brand.id]}
              justAdded={justAdded === selected[brand.id]}
              onSelect={(packId) => setSelected((prev) => ({ ...prev, [brand.id]: packId }))}
              onQuantity={(qty) => setQuantities((prev) => ({ ...prev, [brand.id]: qty }))}
              onAdd={handleAdd}
            />
          ))}
        </div>

        <div className="catalog-foot">
          <p>
            <strong>Mix aur quantity ka andaza nahi laga rahe?</strong> Guest count daalein, hum
            practical mix suggest kar denge.
          </p>
          <a className="btn btn--dark" href="#planner">
            Estimate my function
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
