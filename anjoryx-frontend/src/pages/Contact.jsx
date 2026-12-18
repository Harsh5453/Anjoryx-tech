import SEO from '../components/SEO';
import ContactSection from '../sections/ContactSection';

export default function Contact() {
  return (
    <>
      <SEO title="Contact" path="/contact" description="Tell ANJORYX Technologies about your idea, project or technical challenge." />
      <ContactSection as="h1" className="min-h-screen pb-20 pt-32 sm:pt-44" />
    </>
  );
}
