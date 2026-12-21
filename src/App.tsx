import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import ServicesSection from './sections/ServicesSection';
import CatalogSection from './sections/CatalogSection';
import ProcessSection from './sections/ProcessSection';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import FluidFieldBackground from './components/ui/fluid-field';

// Textura de granulação por cima do fundo fluido, como no efeito original.
const grain =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

// Ordem pensada para clientes: oferta, prova, serviços, produtos, processo, quem faz e contato.
export default function App() {
  return (
    <div style={{ overflowX: 'clip' }}>
      {/* Fundo fixo: aparece nas seções sem cor própria; projetos e soluções o cobrem com fundo escuro. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <FluidFieldBackground />
        <div className="absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: grain }} />
      </div>
      <HeroSection />
      <main>
        <ProjectsSection />
        <ServicesSection />
        <CatalogSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton afterHero />
    </div>
  );
}
