import { Check } from 'lucide-react';
import Button from './Button';

export default function PriceCard({ tier, cta = 'Get a quote' }) {
  const featured = Boolean(tier.highlighted);
  return (
    <div className={`flex h-full flex-col rounded-xl border p-7 ${featured ? 'border-brand bg-wash' : 'border-line bg-surface'}`}>
      <h2 className="text-xl font-semibold">{tier.name}</h2>
      <p className="mt-4 text-sm">Starting from</p>
      <p className="font-display text-4xl font-bold tracking-tight text-ink">{tier.startingFrom}</p>
      {tier.suitableFor && <p className="mt-3 text-sm leading-relaxed">{tier.suitableFor.join(', ')}</p>}
      <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-5">
        {tier.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
            <Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-tealText" />
            {item}
          </li>
        ))}
      </ul>
      <Button to="/contact" variant={featured ? 'primary' : 'secondary'} className="mt-8">{cta}</Button>
    </div>
  );
}
