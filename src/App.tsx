import HeroSection from './sections/HeroSection';
import IntroSection from './sections/IntroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import BenefitsSection from './sections/BenefitsSection';
import ProjectsSection from './sections/ProjectsSection';
import ProcessSection from './sections/ProcessSection';
import ContactSection from './sections/ContactSection';
import WhatsAppButton from './components/WhatsAppButton';
import FluidFieldBackground from './components/ui/fluid-field';

// Textura de granulação por cima do fundo fluido, como no efeito original.
const grain =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

export default function App() {
  return (
    <div style={{ overflowX: 'clip' }}>
      {/* Fundo fixo: aparece nas seções escuras sem cor própria; a seção branca e a de projetos o cobrem. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <FluidFieldBackground />
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: grain }} />
      </div>
      <HeroSection />
      <main>
        <IntroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <BenefitsSection />
        <ProjectsSection />
        <ProcessSection />
        <ContactSection />
      </main>
      <WhatsAppButton afterHero />
    </div>
  );
}
