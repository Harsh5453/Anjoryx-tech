import Button from '../components/Button';

/** Closing prompt for inner pages. */
export default function CtaBand({ title = 'Have an idea? Let’s build something meaningful.', to = '/contact', label = 'Contact Us' }) {
  return (
    <section className="border-t border-line bg-wash py-16 sm:py-20">
      <div className="container-x flex flex-col items-start justify-between gap-7 md:flex-row md:items-center">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <Button to={to} className="shrink-0">{label}</Button>
      </div>
    </section>
  );
}
