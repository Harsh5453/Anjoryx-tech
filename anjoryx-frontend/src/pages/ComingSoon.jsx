import SEO from '../components/SEO';
import Button from '../components/Button';

/** Honest placeholder for pages that are not written yet. */
export default function ComingSoon({ title }) {
  return (
    <>
      <SEO title={title} description={`${title} — ANJORYX Technologies.`} noIndex />
      <section className="container-x flex min-h-[70vh] flex-col items-start justify-center pb-16 pt-32">
        <h1 className="display-lg">{title}</h1>
        <p className="lead mt-5 max-w-md">This page has not been written yet. If you have a question, ask us directly.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/contact">Contact Us</Button>
          <Button to="/" variant="secondary">Back to home</Button>
        </div>
      </section>
    </>
  );
}
