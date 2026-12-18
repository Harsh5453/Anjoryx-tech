import { Link } from 'react-router-dom';
import { Code2, LayoutPanelTop, ServerCog, Workflow, Wrench } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import ServiceVisual from '../components/ServiceVisual';
import { services } from '../data/services';

// Deliberately uneven: size and surface follow the weight of each service.
const LAYOUT = {
  'software-development': { order: 'lg:col-span-7', surface: 'bg-wash', icon: Code2 },
  'web-development': { order: 'lg:col-span-5', surface: 'bg-surface', icon: LayoutPanelTop },
  'backend-api': { order: 'lg:col-span-5', surface: 'bg-surface', icon: ServerCog },
  'ai-automation': { order: 'lg:col-span-7', surface: 'bg-warm', icon: Workflow },
  'technical-support': { order: 'lg:col-span-12', surface: 'bg-surface', icon: Wrench, wide: true },
};
const ORDER = Object.keys(LAYOUT);

export default function Services({ heading = true }) {
  const items = ORDER.map((slug) => services.find((s) => s.slug === slug));
  return (
    <section data-nav="services" aria-label={heading ? undefined : 'Services'} className="section border-t border-line">
      <div className="container-x">
        {heading ? <SectionHeading title="Digital solutions designed to move businesses forward." /> : <h2 className="sr-only">Our services</h2>}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {items.map((service, i) => {
            const { order, surface, icon: Icon, wide } = LAYOUT[service.slug];
            return (
              <Reveal key={service.slug} delay={(i % 2) * 0.08} className={order}>
                <article
                  id={service.slug}
                  className={`group flex h-full scroll-mt-24 flex-col rounded-xl border border-line p-6 transition-[border-color,box-shadow,transform] duration-300 target:border-brand hover:-translate-y-1 hover:border-brand/50 hover:shadow-panel sm:p-8 ${surface} ${wide ? 'lg:flex-row lg:items-center lg:gap-10' : ''}`}
                >
                  <div className={wide ? 'flex-1' : ''}>
                    <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
                      <Icon size={24} aria-hidden="true" className="shrink-0 text-brand transition-transform duration-300 group-hover:-rotate-6" />
                      {service.title}
                    </h3>
                    <p className="mt-3 max-w-lg leading-relaxed">{service.description}</p>
                    <ul className="mt-4 space-y-1 text-sm font-medium text-ink">
                      {service.points.map((p) => (
                        <li key={p} className="flex items-center gap-2.5"><span aria-hidden="true" className="h-px w-3 bg-brand" />{p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={wide ? 'mt-6 lg:mt-0' : 'mt-7'}>
                    <ServiceVisual slug={service.slug} />
                  </div>
                  <p className={wide ? 'mt-6 lg:mt-0' : 'mt-auto pt-7'}>
                    <Link to={`/contact?type=${encodeURIComponent(service.type)}`} className="text-link">{service.cta}</Link>
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
