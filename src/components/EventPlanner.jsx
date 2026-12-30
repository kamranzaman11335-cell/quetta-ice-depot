import { useMemo, useState } from 'react';
import { ArrowRight, Heart, Minus, Plus, Sparkles, Users } from 'lucide-react';
import { EVENT_USE_CASES } from '../data/site';
import { formatPKR } from '../lib/format';
import { buildEstimate, splitCase } from '../lib/order';

const ICONS = { rings: Heart, sparkles: Sparkles, users: Users };
const MIN_GUESTS = 50;
const MAX_GUESTS = 1000;
const STEP = 10;

export default function EventPlanner({ onAddEstimate }) {
  const [guests, setGuests] = useState(200);
  const estimate = useMemo(() => buildEstimate(guests), [guests]);

  const setClampedGuests = (value) => {
    const number = Number(value);
    if (Number.isNaN(number)) return;
    const rounded = Math.round(number / STEP) * STEP;
    setGuests(Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, rounded)));
  };

  return (
    <section className="section planner" id="planner" aria-labelledby="planner-title">
      <div className="container planner__grid">
        <div className="planner__copy">
          <p className="kicker kicker--ice">Marriage halls &amp; family functions</p>
          <h2 id="planner-title">
            Bari dawat?
            <br />
            <span className="planner__outline">Quantity ka hisaab hum laga dein.</span>
          </h2>
          <p className="planner__lead">
            Shaadi ho, walima ya aqiqah — drinks ka mix aur count function ke mood aur guests ke
            hisaab se badalta hai. Neeche guest count daalein aur turant estimate lein.
          </p>

          <ul className="use-cases">
            {EVENT_USE_CASES.map((item) => {
              const Icon = ICONS[item.icon] || Sparkles;
              return (
                <li className="use-case" key={item.id}>
                  <span className="use-case__icon" aria-hidden="true">
                    <Icon size={21} strokeWidth={2.2} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p className="use-case__line">{item.line}</p>
                    <p className="use-case__detail">{item.detail}</p>
                    <div className="use-case__tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="estimator" aria-labelledby="estimator-title">
          <div className="estimator__head">
            <div>
              <p className="estimator__eyebrow">Function cooler</p>
              <h3 id="estimator-title">Guest estimate</h3>
            </div>
            <span className="estimator__badge">Estimate only</span>
          </div>

          <div className="estimator__guests">
            <div className="estimator__count">
              <span>Guests</span>
              <strong>{guests.toLocaleString('en-US')}</strong>
            </div>
            <div className="estimator__stepper">
              <button
                type="button"
                onClick={() => setClampedGuests(guests - STEP)}
                disabled={guests <= MIN_GUESTS}
                aria-label={`Decrease guests by ${STEP}`}
              >
                <Minus size={18} strokeWidth={2.6} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setClampedGuests(guests + STEP)}
                disabled={guests >= MAX_GUESTS}
                aria-label={`Increase guests by ${STEP}`}
              >
                <Plus size={18} strokeWidth={2.6} aria-hidden="true" />
              </button>
            </div>
          </div>

          <label className="sr-only" htmlFor="guest-slider">
            Number of guests
          </label>
          <input
            id="guest-slider"
            className="estimator__range"
            type="range"
            min={MIN_GUESTS}
            max={MAX_GUESTS}
            step={STEP}
            value={guests}
            onChange={(event) => setClampedGuests(event.target.value)}
            style={{ '--fill': `${((guests - MIN_GUESTS) / (MAX_GUESTS - MIN_GUESTS)) * 100}%` }}
          />
          <div className="estimator__scale" aria-hidden="true">
            <span>{MIN_GUESTS}</span>
            <span>1,000</span>
          </div>

          <p className="estimator__summary">
            Approx. <strong>{estimate.glasses} glasses</strong> · 7 glasses per 1.5L bottle · 1 can =
            1 serve
          </p>

          <ul className="estimate-list">
            {estimate.lines.map((line) => {
              const isCan = line.packId === 'sting-250';
              return (
                <li key={line.packId} style={{ '--dot': line.pack.accent }}>
                  <span className="estimate-list__dot" aria-hidden="true" />
                  <div className="estimate-list__name">
                    <strong>{line.brandName}</strong>
                    <span>
                      {line.pack.label} · {line.role}
                    </span>
                  </div>
                  <div className="estimate-list__qty">
                    <strong>
                      {line.qty} {isCan ? 'cans' : 'bottles'}
                    </strong>
                    <span>{isCan ? 'Chilled cans' : splitCase(line.qty, 6)}</span>
                  </div>
                  <span className="estimate-list__total">{formatPKR(line.lineTotal)}</span>
                </li>
              );
            })}
          </ul>

          <div className="estimator__total">
            <span>Estimated drinks total</span>
            <strong>{formatPKR(estimate.total)}</strong>
          </div>
          <p className="estimator__fine">
            Delivery (if any) extra. 1,000+ guests ke liye WhatsApp par poochein. Ye estimate 2
            glasses per guest par based hai.
          </p>

          <button
            type="button"
            className="btn btn--dark btn--block btn--large"
            onClick={() => onAddEstimate(estimate.lines)}
          >
            Add estimate to tray
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
