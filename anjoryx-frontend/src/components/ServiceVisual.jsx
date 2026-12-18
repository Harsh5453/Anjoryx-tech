import { ArrowDown, ArrowRight, Check } from 'lucide-react';

/** A small diagram for each service, drawn in markup. All decorative. */
export default function ServiceVisual({ slug }) {
  if (slug === 'web-development') {
    return (
      <div aria-hidden="true" className="flex items-end gap-3">
        <div className="flex-1 rounded-lg border border-line bg-surface p-3">
          <div className="h-2 w-1/3 rounded-sm bg-brand" />
          <div className="mt-3 h-3 w-4/5 rounded-sm bg-ink/80" />
          <div className="mt-1.5 h-3 w-3/5 rounded-sm bg-ink/80" />
          <div className="mt-3 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-sm bg-wash" />)}</div>
        </div>
        <div className="w-14 rounded-lg border border-line bg-surface p-2">
          <div className="h-1.5 w-2/3 rounded-sm bg-brand" />
          <div className="mt-2 h-2 rounded-sm bg-ink/80" />
          {[0, 1, 2].map((i) => <div key={i} className="mt-1.5 h-4 rounded-sm bg-wash" />)}
        </div>
      </div>
    );
  }
  if (slug === 'software-development') {
    const Box = ({ children, strong }) => (
      <span className={`rounded-lg border px-3 py-2 text-center text-xs font-semibold ${strong ? 'border-brand bg-brand text-onBrand' : 'border-line bg-surface text-ink'}`}>{children}</span>
    );
    return (
      <div aria-hidden="true" className="flex flex-col items-center gap-2">
        <div className="grid w-full grid-cols-3 gap-2"><Box>Staff screens</Box><Box>Customer portal</Box><Box>Reports</Box></div>
        <ArrowDown size={16} className="text-brand" />
        <div className="grid w-full"><Box strong>Your business rules</Box></div>
        <ArrowDown size={16} className="text-brand" />
        <div className="grid w-full grid-cols-2 gap-2"><Box>Database</Box><Box>Integrations</Box></div>
      </div>
    );
  }
  if (slug === 'backend-api') {
    return (
      <pre aria-hidden="true" className="overflow-hidden rounded-lg bg-navy p-4 text-[0.75rem] leading-relaxed text-slate-300">
        <span className="font-semibold text-teal">POST</span> /api/contact{'\n'}
        {'{ "name": "…", "email": "…" }'}{'\n\n'}
        <span className="font-semibold text-emerald-300">201 Created</span>{'\n'}
        {'{ "success": true }'}
      </pre>
    );
  }
  if (slug === 'ai-automation') {
    return (
      <ol aria-hidden="true" className="flex flex-col items-stretch gap-2 text-xs font-semibold text-ink sm:flex-row sm:items-center">
        {['Enquiry arrives', 'Reply sent', 'Task assigned', 'Follow-up due'].map((step, i) => (
          <li key={step} className="contents">
            {i > 0 && <ArrowRight size={14} className="shrink-0 rotate-90 self-center text-tealText sm:rotate-0" />}
            <span className="flex-1 rounded-lg border border-line bg-surface px-3 py-2.5 text-center">{step}</span>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul aria-hidden="true" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-ink">
      {['Fix', 'Update', 'Deploy', 'Monitor'].map((t) => (
        <li key={t} className="flex items-center gap-1.5"><Check size={15} className="text-tealText" />{t}</li>
      ))}
    </ul>
  );
}
