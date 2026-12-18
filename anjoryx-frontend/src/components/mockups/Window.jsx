/** Application window chrome shared by the product previews. */
export default function Window({ title, children, className = '' }) {
  return (
    <div className={`app overflow-hidden rounded-xl border border-line bg-surface text-body shadow-panel ${className}`}>
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-line" />)}
        </span>
        <span className="truncate text-xs font-semibold text-ink">{title}</span>
      </div>
      {children}
    </div>
  );
}
