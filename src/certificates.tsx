import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import CertificatesSection from './sections/CertificatesSection';
import WhatsAppButton from './components/WhatsAppButton';
import { homePage, images } from './data';
import './index.css';

function CertificatesPage() {
  return (
    <div className="min-h-screen bg-ink" style={{ overflowX: 'clip' }}>
      <header className="flex items-center justify-between gap-4 px-6 pb-10 pt-6 md:px-10 md:pt-8">
        <a href={homePage} className="inline-flex items-center gap-2 font-medium uppercase tracking-wider text-mist transition-opacity duration-200 hover:opacity-70">
          <ArrowLeft size={20} aria-hidden="true" />
          Voltar ao portfólio
        </a>
        <a href={homePage} aria-label="Patrick Oliveira, página inicial" className="shrink-0 transition-opacity duration-200 hover:opacity-80">
          <img src={images.logo} alt="" width={320} height={248} className="block h-10 w-auto md:h-12" draggable={false} />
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
