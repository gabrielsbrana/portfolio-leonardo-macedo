import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { BioSection } from './components/BioSection';
import { WorksSection } from './components/WorksSection';
import { GlitchAndSoundSection } from './components/GlitchAndSoundSection';
import { PressSection } from './components/PressSection';
import { ContactSection } from './components/ContactSection';
import { SOCIAL_LINKS, type Lang, type SignalMode } from './data/portfolioData';

export default function App() {
  const [lang, setLang] = useState<Lang>('pt');
  const [signalMode, setSignalMode] = useState<SignalMode>('clean');

  useEffect(() => {
    document.body.dataset.signal = signalMode;
  }, [signalMode]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const marqueeText =
    'LEONARDO MACÊDO ★ LEON, THE WIZARD ★ CRATEÚS → FORTALEZA → BROOKLYN NY ★ AUDIO/VISUAL ★ GLITCH ART ★ PRODUÇÃO MUSICAL ★ @BOATEFANTASMA ★ @TRAMBOLHO.REC ★ ANTROPOCENAS R3MIX (MIS-CE) ★ DOGGOS DREAM (KINSHIP GALLERY) ★ ';

  return (
    <>
      <div className="signal-overlay" aria-hidden="true" />

      <Header
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'pt' ? 'en' : 'pt'))}
        signalMode={signalMode}
        onChangeSignal={setSignalMode}
      />

      <main>
        <Hero lang={lang} />

        <div className="marquee-strip" aria-hidden="true">
          <div className="marquee-track">
            <span>{marqueeText}</span>
            <span>{marqueeText}</span>
          </div>
        </div>

        <BioSection lang={lang} />
        <WorksSection lang={lang} />
        <GlitchAndSoundSection lang={lang} />
        <PressSection lang={lang} />
        <ContactSection lang={lang} />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span>
            © {new Date().getFullYear()} Leonardo Macêdo — Leon, the Wizard
          </span>
          <span>
            {lang === 'pt' ? 'Entre o mar e o sertão · Ceará, Brasil' : 'Between sea and sertão · Ceará, Brazil'}
          </span>
          <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer">
            @leon.thewizard
          </a>
        </div>
      </footer>
    </>
  );
}
