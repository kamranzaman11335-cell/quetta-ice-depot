import { Check, Minus, Plus } from 'lucide-react';
import { formatPKR } from '../lib/format';

export default function ProductCard({
  brand,
  selectedId,
  quantity,
  justAdded,
  onSelect,
  onQuantity,
  onAdd,
}) {
  const pack = brand.packs.find((item) => item.id === selectedId) || brand.packs[0];

  return (
    <article className="product-card" style={{ '--accent': brand.accent, '--soft': brand.soft }}>
      <header className="product-card__head">
        <div>
          <h3>{brand.name}</h3>
          <p>{brand.tagline}</p>
        </div>
        <span className={`kind-badge kind-badge--${pack.kind}`}>
          {pack.kind === 'case' ? 'Case pack' : 'Single piece'}
        </span>
      </header>

      <div className="product-window">
        <img
          key={pack.image}
          src={pack.image}
          alt={`${brand.name} ${pack.label}`}
          loading="eager"
          decoding="async"
          width="360"
          height="360"
        />
        <span className="product-window__note">{pack.note}</span>
      </div>

      <div className="size-picker" role="group" aria-label={`${brand.name} size or case`}>
        {brand.packs.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`size-chip${item.id === pack.id ? ' is-active' : ''}${item.kind === 'case' ? ' size-chip--case' : ''}`}
            aria-pressed={item.id === pack.id}
            onClick={() => onSelect(item.id)}
          >
            {item.short}
          </button>
        ))}
      </div>

      <p className="product-card__selected">
        <strong>{pack.label}</strong>
        <span>{pack.kind === 'case' ? 'Sealed case pack' : 'Loose piece'}</span>
      </p>

      <div className="product-card__buy">
        <div className="price-block">
          <span className="price-block__value">{formatPKR(pack.price)}</span>
          <span className="price-block__unit">{pack.unit}</span>
        </div>

        <div className="qty-stepper qty-stepper--small" role="group" aria-label={`Quantity for ${brand.name} ${pack.label}`}>
          <button
            type="button"
            onClick={() => onQuantity(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
          >
            <Minus size={15} strokeWidth={2.6} aria-hidden="true" />
          </button>
          <span aria-live="polite">{quantity}</span>
          <button
            type="button"
            onClick={() => onQuantity(Math.min(99, quantity + 1))}
            disabled={quantity >= 99}
            aria-label="Increase quantity"
          >
            <Plus size={15} strokeWidth={2.6} aria-hidden="true" />
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`btn btn--add${justAdded ? ' is-added' : ''}`}
        onClick={() => onAdd(brand, pack, quantity)}
        aria-live="polite"
      >
        {justAdded ? (
          <>
            <Check size={18} strokeWidth={3} aria-hidden="true" />
            Added to tray
          </>
        ) : (
          <>
            <Plus size={18} strokeWidth={2.8} aria-hidden="true" />
            Add {quantity} to order
          </>
        )}
      </button>
    </article>
  );
}
