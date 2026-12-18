import SEO from '../components/SEO';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Services from '../sections/Services';
import Products from '../sections/Products';
import WhyUs from '../sections/WhyUs';
import Portfolio from '../sections/Portfolio';
import Process from '../sections/Process';
import ContactSection from '../sections/ContactSection';

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <Hero />
      <About />
      <Services />
      <Products />
      <WhyUs />
      <Portfolio />
      <Process />
      <ContactSection />
    </>
  );
}
