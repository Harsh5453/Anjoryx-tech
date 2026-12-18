import { Check, Clock, ExternalLink } from 'lucide-react';
import Button from './Button';
import Reveal from './Reveal';
import ProductMock from './mockups/ProductMock';
import { STATUS } from '../data/products';

// Each product has its own surface and accent inside the parent brand.
export const PRODUCT_THEME = {
  admission: { section: 'bg-warm', title: '!text-ink', text: '', strong: 'text-ink', mark: 'text-brand', rule: 'border-ink/15', button: 'primary', stage: 'border border-line bg-surface/60' },
  gymos: { section: 'bg-navy text-slate-300', title: '!text-white', text: '', strong: 'text-white', mark: 'text-teal', rule: 'border-white/15', button: 'onDark', stage: 'bg-gradient-to-br from-teal/25 to-brand/20' },
  leadvexa: { section: 'bg-wash', title: '!text-ink', text: '', strong: 'text-ink', mark: 'text-tealText', rule: 'border-brand/20', button: 'primary', stage: 'bg-gradient-to-br from-cyan/20 to-teal/10' },
};

export default function ProductShowcase({ product, flip = false }) {
  const t = PRODUCT_THEME[product.slug];
  const status = STATUS[product.status];
  return (
    <article id={`product-${product.slug}`} aria-labelledby={`${product.slug}-title`} className={`scroll-mt-16 py-16 sm:py-24 ${t.section}`}>
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>
          <h3 id={`${product.slug}-title`} className={`text-4xl font-bold tracking-[-0.03em] sm:text-5xl ${t.title}`}>{product.name}</h3>
          <p className="mt-5 max-w-lg text-lg leading-relaxed">{product.description}</p>
          <p className={`mt-5 flex max-w-lg items-start gap-2 font-semibold ${t.strong}`}>
            <Clock size={18} aria-hidden="true" className={`mt-0.5 shrink-0 ${t.mark}`} />
            {status.note}
          </p>
          <ul className={`mt-6 max-w-md border-t ${t.rule}`}>
            {product.features.map(([name]) => (
              <li key={name} className={`flex items-center gap-3 border-b py-2.5 font-medium ${t.rule} ${t.strong}`}>
                <Check size={16} aria-hidden="true" className={t.mark} />
                {name}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button to={`/products/${product.slug}`} variant={t.button}>{product.cta}</Button>
            {product.status === 'demo' && product.liveUrl && (
              <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className="text-link min-h-[44px] items-center">
                Try the live demo <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.1} className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>
          <div className={`rounded-xl p-3 sm:p-8 ${t.stage}`}>
            <ProductMock slug={product.slug} />
          </div>
          <p className="mt-3 text-xs">{status.caption}</p>
        </Reveal>
      </div>
    </article>
  );
}
