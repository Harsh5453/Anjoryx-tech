import { useState } from 'react';
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import Button from '../components/Button';
import ProductMock from '../components/mockups/ProductMock';

const TABS = [
  { slug: 'leadvexa', label: 'LeadVexa', note: { title: 'Live demo', text: 'Try it in your browser. Data is simulated.', dot: 'bg-teal' } },
  { slug: 'admission', label: 'Admission', note: { title: 'Coming soon', text: 'A design preview with sample data.', dot: 'bg-brand' } },
  { slug: 'gymos', label: 'GymOS', note: { title: 'Coming soon', text: 'A design preview with sample data.', dot: 'bg-brand' } },
];

export default function Hero() {
  const [tab, setTab] = useState(TABS[0]);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  const y = useSpring(useMotionValue(0), { stiffness: 80, damping: 20 });
  // The two layers move by different amounts, which gives gentle depth.
  const backX = useTransform(x, (v) => v * 8);
  const backY = useTransform(y, (v) => v * 8);
  const frontX = useTransform(x, (v) => v * -16);
  const frontY = useTransform(y, (v) => v * -12);

  function onMove(e) {
    if (reduce || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left) / box.width - 0.5);
    y.set((e.clientY - box.top) / box.height - 0.5);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <section data-nav="home" aria-labelledby="hero-title" className="relative bg-gradient-to-b from-wash to-bg pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-10">
        <div className="min-w-0">
          <h1 id="hero-title" className="display-xl">
            <span className="rise block">Engineering</span>
            <span className="rise block [animation-delay:90ms]">the Next Era.</span>
          </h1>
          <p className="lead rise mt-7 max-w-xl [animation-delay:200ms]">
            We build thoughtful digital experiences, powerful software solutions and products that help ambitious
            businesses move forward.
          </p>
          <div className="rise mt-9 flex flex-col gap-3 [animation-delay:300ms] xs:flex-row">
            <Button to="/#products">Explore Our Solutions</Button>
            <Button to="/contact" variant="secondary">Let’s Talk</Button>
          </div>
        </div>

        <div className="rise relative min-w-0 [animation-delay:250ms]" onPointerMove={onMove} onPointerLeave={onLeave}>
          <div aria-hidden="true" className="draft-grid absolute -inset-6 sm:-inset-10" />
          <div role="group" aria-label="Choose a product preview" className="relative mb-4 flex gap-6 border-b border-line">
            {TABS.map((t) => (
              <button
                key={t.slug}
                type="button"
                aria-pressed={tab.slug === t.slug}
                onClick={() => setTab(t)}
                className={`relative min-h-[44px] text-sm font-semibold ${tab.slug === t.slug ? 'text-ink' : 'text-body hover:text-ink'}`}
              >
                {t.label}
                {tab.slug === t.slug && <m.span aria-hidden="true" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} className="absolute inset-x-0 -bottom-px h-0.5 bg-brand" />}
              </button>
            ))}
          </div>

          {/* One shared cell: switching products never moves the page */}
          <m.div style={{ x: backX, y: backY }} className="relative grid grid-cols-1 items-center">
            {TABS.map((t) => (
              <div
                key={t.slug}
                className={`min-w-0 transition-[opacity,transform,visibility] duration-300 [grid-area:1/1] ${tab.slug === t.slug ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-3 opacity-0'}`}
              >
                <ProductMock slug={t.slug} />
              </div>
            ))}
          </m.div>
          <m.div style={{ x: frontX, y: frontY }} className="relative -mt-2 ml-auto w-[16rem] max-w-[85%] rounded-xl border border-line bg-surface p-4 shadow-float sm:-mr-3">
            <p className="flex items-center gap-2 text-sm font-semibold text-ink">
              <span aria-hidden="true" className={`h-2 w-2 rounded-full ${tab.note.dot}`} />
              {tab.note.title}
            </p>
            <p className="mt-1 text-sm leading-snug">{tab.note.text}</p>
          </m.div>
        </div>
      </div>
    </section>
  );
}
