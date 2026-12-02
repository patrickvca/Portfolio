import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import BenefitsSection from './sections/BenefitsSection';
import ProjectsSection from './sections/ProjectsSection';
import ProcessSection from './sections/ProcessSection';
import ContactSection from './sections/ContactSection';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <div className="bg-ink" style={{ overflowX: 'clip' }}>
      <HeroSection />
      <main>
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
