import Reveal from '../components/Reveal';
import { PRINCIPLES } from '../data/site';

export default function WhyUs() {
  return (
    <section aria-labelledby="why-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="why-title" className="display-lg">Built with purpose. Delivered with precision.</h2>
          <p className="lead mt-5 max-w-md">Five things you can hold us to on any project.</p>
        </div>
        <ul className="border-t-2 border-ink">
          {PRINCIPLES.map((p) => (
            <li key={p.title} className="border-b border-line">
              <Reveal className="group relative py-8">
                <span aria-hidden="true" className="absolute -bottom-px left-0 h-0.5 w-0 bg-gradient-to-r from-brand to-teal transition-[width] duration-500 group-hover:w-full" />
                <h3 className="text-2xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed">{p.description}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
