import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import { FromNotesToSystem } from '../sections/About';
import WhyUs from '../sections/WhyUs';
import Process from '../sections/Process';
import CtaBand from '../sections/CtaBand';
import { technologyCategories } from '../data/technologies';

const AREAS = [
  ['Software development services', 'Websites, custom web applications, backends and REST APIs, business automation, and maintenance.'],
  ['Digital products', 'LeadVexa for enquiries and reception, available as a demo. ANJORYX Admission for institutes and GymOS for gyms are coming soon.'],
  ['Custom software solutions', 'Business applications, digital transformation and workflow improvements built for one organisation’s needs.'],
];

export default function AboutPage() {
  return (
    <>
      <SEO title="About" path="/about" description="ANJORYX Technologies is a growing software company building practical digital products, web applications and custom software." />
      <PageHeader title={<>Technology built around <span className="whitespace-nowrap">real-world</span> problems.</>} description="ANJORYX Technologies is a growing software and technology company. We build practical digital products, modern web applications and custom software that help businesses run efficiently and grow." />

      <section className="section" aria-labelledby="belief">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 id="belief" className="display-lg">What we believe</h2>
            <p className="lead mt-6 text-ink">Technology should simplify complexity, improve efficiency and create meaningful business value.</p>
            <p className="mt-5 max-w-lg leading-relaxed">We are building our reputation the slow way: through products you can see, solutions that get used and work delivered carefully.</p>
          </div>
          <Reveal><FromNotesToSystem /></Reveal>
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="areas">
        <div className="container-x">
          <h2 id="areas" className="display-lg mb-10">What we do</h2>
          <dl className="border-t-2 border-ink">
            {AREAS.map(([t, d]) => (
              <div key={t} className="grid gap-2 border-b border-line py-7 md:grid-cols-[1fr_1.4fr] md:gap-10">
                <dt className="font-display text-2xl font-semibold text-ink">{t}</dt>
                <dd className="leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section border-t border-line bg-warm" aria-labelledby="stack">
        <div className="container-x">
          <h2 id="stack" className="display-lg">The tools we work with</h2>
          <p className="lead mt-5 max-w-2xl">A focused, modern set, chosen so your software stays easy to maintain.</p>
          <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {technologyCategories.map((c) => (
              <div key={c.category} className="border-t-2 border-ink pt-4">
                <dt className="font-semibold text-ink">{c.category}</dt>
                <dd><ul className="mt-2 space-y-1 text-sm">{c.items.map((i) => <li key={i}>{i}</li>)}</ul></dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <WhyUs />
      <Process />
      <CtaBand />
    </>
  );
}
