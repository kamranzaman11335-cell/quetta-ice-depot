import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import BrandMarquee from './components/BrandMarquee';
import Catalog from './components/Catalog';
import Contact from './components/Contact';
import EventPlanner from './components/EventPlanner';
import Faq from './components/Faq';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import OrderDrawer from './components/OrderDrawer';
import Process from './components/Process';
import WhyUs from './components/WhyUs';
import { ALL_PACKS } from './data/products';
import { buildOrderMessage, buildWhatsAppUrl } from './lib/order';
import { formatPKR } from './lib/format';

const EMPTY_DETAILS = { name: '', eventType: '', date: '', venue: '', guests: '' };

const packById = Object.fromEntries(ALL_PACKS.map((pack) => [pack.id, pack]));

async function copyToClipboard(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  document.execCommand('copy');
  document.body.removeChild(area);
}

export default function App() {
  const [cart, setCart] = useState({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [copied, setCopied] = useState(false);
  const [details, setDetails] = useState(EMPTY_DETAILS);
  const toastTimer = useRef(null);
  const copyTimer = useRef(null);
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(
    () => () => {
      clearTimeout(toastTimer.current);
      clearTimeout(copyTimer.current);
    },
    [],
  );

  const showToast = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2800);
  }, []);

  const openDrawer = useCallback(() => {
    lastFocusedRef.current = document.activeElement;
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
    window.requestAnimationFrame(() => {
      lastFocusedRef.current?.focus?.();
    });
  }, []);

  const addQuantity = useCallback((packId, quantity) => {
    setCart((prev) => ({
      ...prev,
      [packId]: Math.min(99, (prev[packId] || 0) + quantity),
    }));
  }, []);

  const handleAdd = useCallback(
    (brand, pack, quantity) => {
      addQuantity(pack.id, quantity);
      showToast(`${brand.name} ${pack.label} × ${quantity} added to order tray`);
    },
    [addQuantity, showToast],
  );

  const handleAddEstimate = useCallback(
    (estimateLines) => {
      estimateLines.forEach((line) => addQuantity(line.packId, line.qty));
      lastFocusedRef.current = document.activeElement;
      setDrawerOpen(true);
      showToast('Function estimate added — adjust any quantity in the tray');
    },
    [addQuantity, showToast],
  );

  const lines = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([packId, qty]) => {
          const pack = packById[packId];
          return { ...pack, qty, lineTotal: pack.price * qty };
        }),
    [cart],
  );

  const subtotal = useMemo(() => lines.reduce((sum, line) => sum + line.lineTotal, 0), [lines]);
  const cartCount = useMemo(() => lines.reduce((sum, line) => sum + line.qty, 0), [lines]);

  const message = useMemo(
    () => buildOrderMessage({ lines, details, subtotal }),
    [lines, details, subtotal],
  );
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(message), [message]);

  const handleCopy = useCallback(async () => {
    try {
      await copyToClipboard(message);
      setCopied(true);
      showToast('Order list copied — paste it on WhatsApp');
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 1900);
    } catch {
      showToast('Copy nahi ho saka. Order tray se text select kar ke copy karein.');
    }
  }, [message, showToast]);

  const setLineQty = useCallback((packId, qty) => {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[packId];
      else next[packId] = Math.min(99, qty);
      return next;
    });
  }, []);

  const removeLine = useCallback((packId) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[packId];
      return next;
    });
  }, []);

  const clearTray = useCallback(() => {
    setCart({});
    showToast('Order tray cleared');
  }, [showToast]);

  const browseFromDrawer = useCallback(() => {
    closeDrawer();
    window.setTimeout(() => {
      document.getElementById('drinks')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  }, [closeDrawer]);

  return (
    <div className="site" id="top">
      <Header cartCount={cartCount} onOpenTray={openDrawer} />

      <main>
        <Hero />
        <BrandMarquee />
        <WhyUs />
        <Catalog onAdd={handleAdd} />
        <EventPlanner onAddEstimate={handleAddEstimate} />
        <Process />
        <Faq />
        <Contact />
      </main>

      <Footer />

      {cartCount > 0 && !drawerOpen && (
        <div className="mobile-bar" role="region" aria-label="Order tray summary">
          <div className="mobile-bar__info">
            <span>{cartCount} item{cartCount > 1 ? 's' : ''} in tray</span>
            <strong>{formatPKR(subtotal)}</strong>
          </div>
          <button type="button" className="btn btn--primary btn--small" onClick={openDrawer}>
            View order
          </button>
        </div>
      )}

      <OrderDrawer
        open={drawerOpen}
        lines={lines}
        subtotal={subtotal}
        details={details}
        onDetailsChange={setDetails}
        onClose={closeDrawer}
        onInc={(packId) => setLineQty(packId, (cart[packId] || 0) + 1)}
        onDec={(packId) => setLineQty(packId, (cart[packId] || 0) - 1)}
        onRemove={removeLine}
        onClear={clearTray}
        onBrowse={browseFromDrawer}
        onCopy={handleCopy}
        copied={copied}
        whatsappUrl={whatsappUrl}
        closeButtonRef={closeButtonRef}
      />

      {toast && (
        <div className={`toast${drawerOpen && lines.length > 0 ? ' toast--drawer' : ''}`} role="status" aria-live="polite">
          <span className="toast__icon">
            <Check size={16} strokeWidth={3} />
          </span>
          <span>{toast}</span>
          <button type="button" className="toast__close" onClick={() => setToast('')} aria-label="Dismiss message">
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
