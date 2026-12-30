import { useEffect, useState } from 'react';
import { Menu, Phone, ShoppingBag, Snowflake, X } from 'lucide-react';
import { BUSINESS, NAV_LINKS } from '../data/site';
import Logo from './Logo';

export default function Header({ cartCount, onOpenTray }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announce">
        <div className="container announce__inner">
          <span className="announce__left">
            <Snowflake size={14} aria-hidden="true" />
            Marriage halls, caterers &amp; family functions — PECHS, Karachi
          </span>
          <span className="announce__right">Single piece ya poora case — dono available</span>
        </div>
      </div>

      <header className={`header${scrolled ? ' header--scrolled' : ''}${menuOpen ? ' header--menu-open' : ''}`}>
        <div className="container header__inner">
          <Logo onClick={closeMenu} />

          <nav className="header__nav" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="header__link">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <a className="header__phone" href={BUSINESS.phoneHref}>
              <Phone size={15} aria-hidden="true" />
              <span>{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              type="button"
              className="tray-button"
              onClick={onOpenTray}
              aria-label={`Open order tray, ${cartCount} item${cartCount === 1 ? '' : 's'}`}
            >
              <ShoppingBag size={17} aria-hidden="true" />
              <span className="tray-button__label">My order</span>
              <span className="tray-button__count" key={cartCount}>
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu" id="mobile-menu">
            <nav className="container mobile-menu__inner" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} className="mobile-menu__link" onClick={closeMenu}>
                  {link.label}
                </a>
              ))}
              <a href={BUSINESS.phoneHref} className="mobile-menu__phone" onClick={closeMenu}>
                <Phone size={17} aria-hidden="true" />
                {BUSINESS.phoneDisplay}
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
