const STEPS = [
  {
    number: '1',
    title: 'Function details bhejein',
    copy:
      'WhatsApp par event type, date, venue ya area aur guest count batayein — ya order tray se apna mix bhej dein. Single pieces aur cases, dono list kar sakte hain.',
  },
  {
    number: '2',
    title: 'Mix aur rate confirm karein',
    copy:
      'Hum stock, final rate aur delivery charge confirm karte hain. Cases aur loose bottles ka count saath milta hai, taake hall ya ghar par koi cheez kam na pade.',
  },
  {
    number: '3',
    title: 'Chilled supply, venue tak',
    copy:
      'Confirm order ke baad drinks aap ke venue ya pickup ke liye ready. Kitni der pehle chahiye aur kis time par, ye order confirm karte waqt tay ho jata hai.',
  },
];

export default function Process() {
  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <div className="section-head section-head--split process__head">
          <div>
            <p className="kicker kicker--ink">Order se venue tak</p>
            <h2 id="process-title">
              Teen seedhe steps.
              <br />
              <span className="text-ice">Baqi hum sambhal lenge.</span>
            </h2>
          </div>
          <p className="section-lead section-lead--right">
            Koi login, koi lambi form nahi. Apni list ya guest count bhejein aur rate confirm karein
            — kaam shuru.
          </p>
        </div>

        <ol className="steps">
          {STEPS.map((step) => (
            <li className="step" key={step.number}>
              <span className="step__num" aria-hidden="true">
                {step.number}
              </span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
