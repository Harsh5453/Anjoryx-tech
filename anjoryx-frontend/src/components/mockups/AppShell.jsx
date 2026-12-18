import { useState } from 'react';
import Window from './Window';

export const ACCENTS = {
  blue: { solid: 'bg-brand text-onBrand', soft: 'bg-brand/10 text-brandText', rail: 'bg-wash' },
  teal: { solid: 'bg-teal text-navy', soft: 'bg-teal/15 text-tealText', rail: 'bg-navy' },
};

export function Avatar({ name, tone = 'bg-brand/10 text-brandText' }) {
  return (
    <span aria-hidden="true" className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[0.62rem] font-bold ${tone}`}>
      {name.split(' ').map((w) => w[0]).join('')}
    </span>
  );
}

export function Card({ title, children, className = '' }) {
  return (
    <div className={`min-w-0 rounded-lg border border-line p-3 ${className}`}>
      {title && <p className="mb-2.5 text-[0.72rem] font-semibold text-ink">{title}</p>}
      {children}
    </div>
  );
}

export function Stat({ label, value, note, noteClass = 'text-tealText' }) {
  return (
    <Card>
      <p className="truncate text-[0.66rem]">{label}</p>
      <p className="font-display text-xl font-bold leading-tight tracking-tight text-ink">{value}</p>
      <p className={`truncate text-[0.62rem] font-semibold ${noteClass}`}>{note}</p>
    </Card>
  );
}

/**
 * Sidebar, header and view switcher for a product preview. All views share one
 * grid cell, so switching between them never changes the window's height.
 */
export default function AppShell({ title, heading, accent, icons, views, className }) {
  const names = Object.keys(views);
  const [view, setView] = useState(names[0]);
  const a = ACCENTS[accent];

  return (
    <Window title={title} className={className}>
      <div className="flex">
        <div aria-hidden="true" className={`app-rail w-12 shrink-0 flex-col items-center gap-2 border-r border-line py-3 ${a.rail}`}>
          {icons.map((Icon, i) => (
            <span key={i} className={`flex h-8 w-8 items-center justify-center rounded-lg ${i === 0 ? a.solid : accent === 'teal' ? 'text-slate-400' : 'text-body'}`}>
              <Icon size={15} />
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3">
            <p className="font-display text-sm font-bold text-ink">{heading}</p>
            <div role="group" aria-label={`${title} preview views`} className="flex gap-0.5 rounded-lg border border-line p-0.5">
              {names.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={view === n}
                  onClick={() => setView(n)}
                  className={`min-h-[28px] rounded-md px-2 text-[0.68rem] font-semibold transition-colors ${view === n ? a.solid : 'text-body hover:bg-wash'}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 p-3">
            {names.map((n) => (
              <div key={n} className={`min-w-0 transition-opacity duration-300 [grid-area:1/1] ${view === n ? 'opacity-100' : 'invisible opacity-0'}`}>
                {views[n]}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}
