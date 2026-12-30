import { ArrowUpRight, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '../data/site';

const WA_MESSAGE = encodeURIComponent(
  'Assalam-o-Alaikum, Quetta Ice Depot! Mujhe function ke liye cold drinks ka order karna hai. Event: ____, Date: ____, Venue/area: ____, Guests: ____. Please rate aur availability batayein.',
);

export default function Contact() {
  const waLink = `https://wa.me/${BUSINESS.whatsapp}?text=${WA_MESSAGE}`;

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__copy">
          <p className="kicker kicker--ice">Contact &amp; order</p>
          <h2 id="contact-title">
            Function hai?
            <br />
            <span className="contact__outline">Thanda hum sambhal lenge.</span>
          </h2>
          <p className="contact__lead">
            Shaadi, walima, mehndi, aqiqah ya family dawat — bas guest count aur list bhej dein.
            Baqi stock, rate aur delivery hum sambhal lenge.
          </p>

          <div className="contact__actions">
            <a className="btn btn--yellow btn--large" href={waLink} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={19} aria-hidden="true" />
              WhatsApp par order karein
            </a>
            <a className="btn btn--ghost btn--large" href={BUSINESS.phoneHref}>
              <Phone size={18} aria-hidden="true" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>

          <div className="contact__areas">
            <p className="contact__areas-title">Delivery enquiries welcome from</p>
            <ul className="area-pills" aria-label="Areas we take delivery enquiries from">
              {BUSINESS.areas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <aside className="contact-card" aria-label="Depot address and hours">
          <div className="contact-card__map" aria-hidden="true">
            <span className="contact-card__grid" />
            <span className="contact-card__road contact-card__road--a" />
            <span className="contact-card__road contact-card__road--b" />
            <span className="contact-card__pin">
              <MapPin size={26} strokeWidth={2.3} />
            </span>
            <span className="contact-card__plus">V3C5+JHV</span>
          </div>

          <div className="contact-card__body">
            <p className="contact-card__label">Depot address</p>
            <h3>Block 2, PECHS · Karachi</h3>
            <p className="contact-card__address">{BUSINESS.address}</p>

            <a className="text-link text-link--dark" href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>

            <hr className="contact-card__rule" />

            <ul className="contact-card__facts">
              <li>
                <Clock size={18} aria-hidden="true" />
                <div>
                  <span>Hours</span>
                  <strong>{BUSINESS.hours}</strong>
                </div>
              </li>
              <li>
                <Phone size={18} aria-hidden="true" />
                <div>
                  <span>Call / WhatsApp</span>
                  <strong>{BUSINESS.phoneDisplay}</strong>
                </div>
              </li>
            </ul>

            <p className="contact-card__note">
              Bulk orders ke liye pehle WhatsApp par list bhejna behtar hai, taake stock aur timing
              confirm ho jaye.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
