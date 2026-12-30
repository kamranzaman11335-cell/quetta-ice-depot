import { ArrowUpRight, Package } from 'lucide-react';
import { BRANDS } from '../data/products';
import { WHY_BRANDS_NOTE } from '../data/site';

const AUDIENCE = ['Marriage halls', 'Caterers', 'Shaadi & Walima', 'Mehndi & Mayun', 'Aqiqah & birthdays', 'Family dawats'];

export default function WhyUs() {
  return (
    <section className="section why" id="why" aria-labelledby="why-title">
      <div className="container">
        <div className="section-head section-head--split why__head">
          <div>
            <p className="kicker">Halls aur families ka bharosa</p>
            <h2 id="why-title">
              Hall ho ya ghar ki dawat —
              <br />
              <span className="text-ice">thanda hum sambhal lenge.</span>
            </h2>
          </div>
          <div className="why__intro">
            <p className="section-lead">
              Quetta Ice Depot Block 2, PECHS se cold drinks ki supply karta hai. Aap list dein,
              hum brand-wise count, cases aur chilled stock ready karte hain.
            </p>
            <ul className="audience-pills" aria-label="Who we supply">
              {AUDIENCE.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="why-bento">
          <article className="bento bento--brands">
            <p className="bento__label">Saat brands, ek supplier</p>
            <h3>Poora drinks counter, ek hi jagah.</h3>
            <p className="bento__copy">{WHY_BRANDS_NOTE}</p>
            <ul className="brand-pills" aria-label="Brands available">
              {BRANDS.map((brand) => (
                <li key={brand.id} style={{ '--dot': brand.accent }}>
                  <span className="brand-pills__dot" aria-hidden="true" />
                  {brand.name}
                </li>
              ))}
            </ul>
          </article>

          <article className="bento bento--yellow">
            <span className="bento__icon" aria-hidden="true">
              <Package size={24} strokeWidth={2.2} />
            </span>
            <p className="bento__big">
              Single piece
              <br />
              ya poora case.
            </p>
            <p className="bento__copy">
              Chhota order ho ya hall ka full case — counter se dono milte hain, ek hi jagah se.
            </p>
          </article>

          <article className="bento bento--ink">
            <p className="bento__label">Marriage halls &amp; caterers</p>
            <h3>Count match. Loading ready.</h3>
            <p className="bento__copy">
              Shaadi, walima aur mehndi ke liye brand-wise cases, cans aur bottles. Staff ko clear
              list, aap ko tension-free supply.
            </p>
          </article>

          <article className="bento bento--frost">
            <p className="bento__label">Family functions</p>
            <h3>Guest count batao, mix hum suggest karein.</h3>
            <p className="bento__copy">
              Aqiqah, birthday ya family dawat — neeche guest estimate se quantity ka andaza
              lagayein, phir WhatsApp par confirm karein.
            </p>
            <a href="#planner" className="text-link">
              Estimate my function
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
