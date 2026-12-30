import { ChevronDown, MessageCircle } from 'lucide-react';
import { BUSINESS } from '../data/site';

const FAQS = [
  {
    q: 'Kya single piece bhi milta hai?',
    a: 'Ji haan. Har brand ki single bottle ya can bhi milti hai, aur poora case bhi. Har brand card mein single sizes aur "Case pack" options alag se diye hain.',
  },
  {
    q: 'Kya website ki prices final hain?',
    a: 'Nahi. Ye indicative market rates hain jo 29 Dec 2026 ko check kiye gaye. Final rate, bulk discount aur delivery charge WhatsApp par confirm hote hain.',
  },
  {
    q: 'Delivery kahan tak hoti hai?',
    a: 'PECHS aur qareebi Karachi areas ke liye delivery arrange ki jati hai. Apna hall ya area WhatsApp par bhejein — timing aur charge confirm kar diye jayenge.',
  },
  {
    q: 'Shaadi ya bari dawat ke liye kitni advance booking chahiye?',
    a: 'Jitni jaldi confirm karein utna behtar, khaas kar shaadi season mein. Guest count aur brand-wise list pehle bhej dein; hum stock check kar ke availability batayenge.',
  },
  {
    q: 'Drinks chilled milti hain?',
    a: 'Haan, chilled supply ke liye bol sakte hain. Venue par drinks kitni der pehle chahiye, ye order confirm karte waqt bata dein.',
  },
  {
    q: 'Shadi ke liye kaunsa mix best hai?',
    a: 'Upar "Function cooler" mein guest count daalein — hum cola, lemon-lime, orange aur energy ka practical mix suggest karte hain. Phir aap apni pasand se kam ya zyada kar sakte hain.',
  },
  {
    q: 'Payment kaise hota hai?',
    a: 'Order confirm karte waqt payment terms WhatsApp ya phone par tay hote hain. Website par koi online payment nahi liya jata.',
  },
];

export default function Faq() {
  const waLink = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
    'Assalam-o-Alaikum, Quetta Ice Depot! Mujhe function ke liye cold drinks ka rate aur availability janna hai.',
  )}`;

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div className="faq__intro">
          <p className="kicker kicker--ink">Aam sawalat</p>
          <h2 id="faq-title">
            Pooch lein,
            <br />
            <span className="text-ice">phir order karein.</span>
          </h2>
          <p className="section-lead">
            Rate, stock ya delivery — jo bhi clear karna ho, pehle pooch lein. Baqi hisaab hum
            WhatsApp par saath mila lenge.
          </p>
          <a className="text-link text-link--dark" href={waLink} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            WhatsApp par sawal poochein
          </a>
        </div>

        <div className="faq__list">
          {FAQS.map((item, index) => (
            <details className="faq-item" key={item.q} open={index === 0}>
              <summary>
                <span className="faq-item__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="faq-item__question">{item.q}</span>
                <span className="faq-item__chevron" aria-hidden="true">
                  <ChevronDown size={19} strokeWidth={2.4} />
                </span>
              </summary>
              <p className="faq-item__answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
