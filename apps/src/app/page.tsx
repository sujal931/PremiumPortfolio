import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import Projects from '@/components/projects';
import About from '@/components/about';
import Experience from '@/components/experience';
import Skills from '@/components/skills';
import Contact from '@/components/contact';
import Footer from '@/components/footer';
import Cursor from '@/components/fx/cursor';
import StructuredData from '@/components/structured-data';

export default function PortfolioPage() {
  return (
    <>
      <StructuredData />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Navbar />
      <main id="main" className="relative">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
