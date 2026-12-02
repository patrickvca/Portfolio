import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import CertificatesSection from './sections/CertificatesSection';
import WhatsAppButton from './components/WhatsAppButton';
import { homePage } from './data';
import './index.css';

function CertificatesPage() {
  return (
    <div className="min-h-screen bg-ink" style={{ overflowX: 'clip' }}>
      <header className="px-6 pb-10 pt-6 md:px-10 md:pt-8">
        <a href={homePage} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70">
          <ArrowLeft size={20} aria-hidden="true" />
          Voltar ao portfólio
        </a>
      </header>
      <main>
        <CertificatesSection />
      </main>
      <WhatsAppButton />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <CertificatesPage />
    </MotionConfig>
  </StrictMode>,
);
