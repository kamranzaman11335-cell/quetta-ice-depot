import { BRANDS, PRICE_CHECKED } from '../data/products';
import { BUSINESS, NAV_LINKS } from '../data/site';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo />
            <p>
              Quetta Ice Depot — cold drink agency in Block 2, PECHS. Chilled soft drinks, cans and
              cases for marriage halls, caterers and big family functions across Karachi.
            </p>
          </div>

          <div className="footer__col">
            <h3>Drinks</h3>
            <ul>
              {BRANDS.map((brand) => (
                <li key={brand.id}>
                  <a href="#drinks">{brand.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3>Explore</h3>
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h3>Contact</h3>
            <ul>
              <li>
                <a href={BUSINESS.phoneHref}>{BUSINESS.phoneDisplay}</a>
              </li>
              <li>
                <a href={BUSINESS.mapUrl} target="_blank" rel="noopener noreferrer">
                  {BUSINESS.address}
                </a>
              </li>
              <li>{BUSINESS.hours}</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 {BUSINESS.name} · {BUSINESS.tagline}, PECHS Karachi</p>
          <p>
            Prices are indicative market rates checked {PRICE_CHECKED} and may change. Product images
            are for indication; packaging may vary.
          </p>
        </div>
      </div>
    </footer>
  );
}
