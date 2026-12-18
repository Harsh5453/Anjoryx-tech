import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found" description="This page does not exist." noIndex />
      <section className="relative flex min-h-[80vh] items-center pb-16 pt-32">
        <div aria-hidden="true" className="draft-grid absolute inset-0" />
        <div className="container-x relative">
          <p aria-hidden="true" className="font-display text-[clamp(6rem,24vw,16rem)] font-bold leading-none tracking-[-0.06em] text-brand">404</p>
          <h1 className="display-lg mt-4">This page is not on the drawing.</h1>
          <p className="lead mt-4 max-w-md">The address may be mistyped, or the page has moved.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button to="/">Back to home</Button>
            <Link to="/portfolio" className="text-link py-2">See our work</Link>
            <Link to="/contact" className="text-link py-2">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
