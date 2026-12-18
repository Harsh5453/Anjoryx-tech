import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import Services from '../sections/Services';
import Process from '../sections/Process';
import CtaBand from '../sections/CtaBand';

const SOLUTIONS = [
  ['Tailored business applications', 'Internal tools and portals built around your records, roles and approvals.'],
  ['Digital transformation', 'Moving registers, spreadsheets and chat threads into one dependable system, a step at a time.'],
  ['Workflow optimisation', 'Finding the repeated steps and the handovers that stall, then removing or automating them.'],
  ['Business-specific software', 'When off-the-shelf tools do not fit, software that follows how you already work.'],
];

export default function ServicesPage() {
  return (
    <>
      <SEO title="Services" path="/services" description="Website development, custom software, backend and REST APIs, business automation and application maintenance from ANJORYX Technologies." />
      <PageHeader title="Digital solutions designed to move businesses forward." description="Each engagement starts with understanding the problem, not pushing a template." />
      <Services heading={false} />

      <section id="custom-solutions" aria-labelledby="custom-title" className="section scroll-mt-16 border-t border-line">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="custom-title" className="display-lg">Custom software solutions</h2>
            <p className="lead mt-5">For problems that do not fit a single service.</p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {SOLUTIONS.map(([t, d]) => (
              <div key={t} className="border-t-2 border-ink py-6">
                <dt className="font-display text-xl font-semibold text-ink">{t}</dt>
                <dd className="mt-2 leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Process />
      <CtaBand title="Want a sense of cost before we talk?" to="/pricing" label="See starting prices" />
    </>
  );
}
