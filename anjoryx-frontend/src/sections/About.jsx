import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal';

const PAPER = [
  { text: 'Call Priya back about the evening batch', tilt: '-rotate-3' },
  { text: 'Fee register, page 14: two entries unclear', tilt: 'rotate-2 ml-6' },
  { text: 'Who renewed this month?', tilt: '-rotate-1 ml-2' },
];
const RECORD = [['Enquiry', 'Follow-up scheduled'], ['Fee entry', 'Recorded once'], ['Renewal', 'Flagged automatically']];

/** Scattered notes on one side, one clean record on the other. */
export function FromNotesToSystem() {
  return (
    <figure className="relative rounded-xl bg-warm p-5 sm:p-8">
      <ul aria-label="Scattered notes" className="space-y-3">
        {PAPER.map((n) => (
          <li key={n.text} className={`max-w-[17rem] border border-line bg-surface px-4 py-3 text-sm text-ink shadow-panel ${n.tilt}`}>{n.text}</li>
        ))}
      </ul>
      <div className="relative mt-6 rounded-xl border border-line bg-surface shadow-float sm:ml-16">
        <p className="border-b border-line px-4 py-3 text-sm font-semibold text-ink">The same day, in one system</p>
        <dl className="divide-y divide-line px-4 text-sm">
          {RECORD.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-4 py-3">
              <dt>{k}</dt>
              <dd className="text-right font-semibold text-tealText">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="mt-4 text-xs">An illustration of the kind of work software should take off your desk.</figcaption>
    </figure>
  );
}

export default function About() {
  return (
    <section data-nav="about" aria-labelledby="about-title" className="section border-t border-line">
      <div className="container-x grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <Reveal>
          <h2 id="about-title" className="display-lg max-w-xl">Technology built around <span className="whitespace-nowrap">real-world</span> problems.</h2>
          <p className="mt-8 max-w-xl font-display text-2xl font-medium leading-snug text-ink sm:text-[1.75rem]">
            At ANJORYX Technologies, we believe technology should simplify complexity, improve efficiency and create
            meaningful business value.
          </p>
          <div className="mt-8 grid max-w-xl gap-5 leading-relaxed sm:grid-cols-2">
            <p>We are a growing software company. We would rather earn trust through working products than through big claims.</p>
            <p>We are also shaping our own products for front desks, institutes and gyms, and bring the same care to client work.</p>
          </div>
          <Link to="/about" className="text-link mt-8">More about ANJORYX</Link>
        </Reveal>
        <Reveal delay={0.1}>
          <FromNotesToSystem />
        </Reveal>
      </div>
    </section>
  );
}
