import { useRef } from 'react';
import { m, useReducedMotion, useScroll } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { PROCESS } from '../data/site';

/** A real sequence, so the steps are numbered. The line draws as you scroll. */
export default function Process() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });

  return (
    <section aria-labelledby="process-title" className="section border-t border-line bg-warm">
      <div className="container-x">
        <SectionHeading id="process-title" title="From idea to implementation." />
        <div ref={ref} className="relative">
          <div aria-hidden="true" className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-line lg:bottom-auto lg:left-0 lg:right-0 lg:top-[5px] lg:h-0.5 lg:w-auto" />
          <m.div aria-hidden="true" style={reduce ? undefined : { scaleY: scrollYProgress }} className="absolute bottom-0 left-[5px] top-2 w-0.5 origin-top bg-brand lg:hidden" />
          <m.div aria-hidden="true" style={reduce ? undefined : { scaleX: scrollYProgress }} className="absolute left-0 right-0 top-[5px] hidden h-0.5 origin-left bg-brand lg:block" />
          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {PROCESS.map((step, i) => (
              <li key={step.title} className="relative pl-9 lg:pl-0 lg:pt-10">
                <span aria-hidden="true" className="absolute left-0 top-1.5 h-3 w-3 border-2 border-brand bg-bg lg:top-0" />
                <h3 className="flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
                  <span className="text-brandText">{String(i + 1).padStart(2, '0')}</span>
                  {step.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink">{step.description}</p>
                <p className="mt-3 text-sm leading-relaxed">You get: {step.output}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
