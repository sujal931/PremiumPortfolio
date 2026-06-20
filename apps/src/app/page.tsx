import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import About from '@/components/about';
import Experience from '@/components/experience';
import Projects from '@/components/projects';
import Skills from '@/components/skills';
import Achievements from '@/components/achievements';
import Contact from '@/components/contact';

export default function PortfolioPage() {
  return (
    <main
      className="min-h-screen selection:bg-purple-500 selection:text-white"
      style={{ backgroundColor: '#080810' }}
    >
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Achievements />
      <Contact />

      <footer
        className="py-10 text-center px-6"
        style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <p
          className="text-sm tracking-widest uppercase"
          style={{ color: 'rgba(255,255,255,0.25)' }}
        >
          © 2026 Sujal Gupta · Designed & Built with passion
        </p>
      </footer>
    </main>
  );
}
