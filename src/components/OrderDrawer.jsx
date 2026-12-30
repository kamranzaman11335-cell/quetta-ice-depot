import { useEffect, useRef } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { EVENT_TYPES } from '../data/site';
import { formatPKR } from '../lib/format';

function DetailsForm({ details, onChange }) {
  const update = (field) => (event) => onChange((prev) => ({ ...prev, [field]: event.target.value }));

  return (
    <div className="drawer__details">
      <div className="drawer__section-head">
        <h3>
          Function details <span>(optional)</span>
        </h3>
        <p>In se WhatsApp message mein poori tafseel jayegi.</p>
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Aap ka naam</span>
          <input type="text" value={details.name} onChange={update('name')} placeholder="e.g. Ahmed" autoComplete="name" />
        </label>
        <label className="field">
          <span>Event type</span>
          <select value={details.eventType} onChange={update('eventType')}>
            <option value="">Select event</option>
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Event date</span>
          <input type="date" value={details.date} onChange={update('date')} />
        </label>
        <label className="field">
          <span>Guests (approx.)</span>
          <input
            type="number"
            min="1"
            inputMode="numeric"
            value={details.guests}
            onChange={update('guests')}
            placeholder="e.g. 250"
          />
        </label>
        <label className="field field--full">
          <span>Hall / area</span>
          <input type="text" value={details.venue} onChange={update('venue')} placeholder="e.g. Royal Palm, Gulshan" />
        </label>
      </div>
    </div>
  );
}

export default function OrderDrawer({
  open,
  lines,
  subtotal,
  details,
  onDetailsChange,
  onClose,
  onInc,
  onDec,
  onRemove,
  onClear,
  onBrowse,
  onCopy,
  copied,
  whatsappUrl,
  closeButtonRef,
}) {
  const itemCount = lines.reduce((sum, line) => sum + line.qty, 0);
  const drawerRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = drawerRef.current?.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !drawerRef.current.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      clearTimeout(focusTimer);
    };
  }, [open, onClose, closeButtonRef]);

  if (!open) return null;

  return (
    <div className="drawer-root">
      <button type="button" className="drawer-backdrop" onClick={onClose} aria-label="Close order tray" tabIndex={-1} />

      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" ref={drawerRef}>
        <header className="drawer__head">
          <div>
            <p className="drawer__eyebrow">Order tray</p>
            <h2 id="drawer-title">
              {lines.length ? `${itemCount} item${itemCount === 1 ? '' : 's'} ready` : 'Aap ka order'}
            </h2>
          </div>
          <button
            type="button"
            className="drawer__close"
            onClick={onClose}
            ref={closeButtonRef}
            aria-label="Close order tray"
          >
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer__empty">
            <span className="drawer__empty-icon" aria-hidden="true">
              <ShoppingBag size={30} strokeWidth={1.8} />
            </span>
            <h3>Tray abhi khali hai</h3>
            <p>Drinks &amp; prices se apni pasand ke brands aur sizes tray mein add karein.</p>
            <button type="button" className="btn btn--dark" onClick={onBrowse}>
              Drinks dekhein
            </button>
          </div>
        ) : (
          <>
            <div className="drawer__body">
              <ul className="tray-list" aria-label="Items in your order tray">
                {lines.map((line) => (
                  <li className="tray-line" key={line.id}>
                    <div className="tray-line__thumb" style={{ '--soft': line.soft }}>
                      <img src={line.image} alt="" loading="lazy" />
                    </div>
                    <div className="tray-line__main">
                      <div className="tray-line__top">
                        <div>
                          <strong>{line.brandName}</strong>
                          <span>{line.label}</span>
                        </div>
                        <button
                          type="button"
                          className="tray-line__remove"
                          onClick={() => onRemove(line.id)}
                          aria-label={`Remove ${line.brandName} ${line.label} from tray`}
                        >
                          <Trash2 size={16} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="tray-line__bottom">
                        <div className="qty-stepper qty-stepper--small" role="group" aria-label={`Quantity for ${line.brandName} ${line.label}`}>
                          <button type="button" onClick={() => onDec(line.id)} aria-label={`Decrease ${line.brandName} ${line.label}`}>
                            <Minus size={15} strokeWidth={2.6} aria-hidden="true" />
                          </button>
                          <span>{line.qty}</span>
                          <button
                            type="button"
                            onClick={() => onInc(line.id)}
                            disabled={line.qty >= 99}
                            aria-label={`Increase ${line.brandName} ${line.label}`}
                          >
                            <Plus size={15} strokeWidth={2.6} aria-hidden="true" />
                          </button>
                        </div>
                        <span className="tray-line__total">{formatPKR(line.lineTotal)}</span>
                      </div>
                      <p className="tray-line__unit">
                        {formatPKR(line.price)} {line.unit}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <button type="button" className="drawer__clear" onClick={onClear}>
                Clear tray
              </button>

              <DetailsForm details={details} onChange={onDetailsChange} />
            </div>

            <footer className="drawer__foot">
              <div className="drawer__subtotal">
                <span>Estimated total</span>
                <strong>{formatPKR(subtotal)}</strong>
              </div>
              <p className="drawer__fine">
                Indicative prices. Delivery aur final rate WhatsApp par confirm honge.
              </p>
              <a className="btn btn--whatsapp btn--block" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle size={18} aria-hidden="true" />
                Send order on WhatsApp
              </a>
              <button type="button" className={`btn btn--outline btn--block${copied ? ' is-copied' : ''}`} onClick={onCopy}>
                {copied ? (
                  <>
                    <Check size={18} strokeWidth={2.8} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={18} aria-hidden="true" />
                    Copy order list
                  </>
                )}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
