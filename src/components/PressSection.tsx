import { useState, useEffect } from 'react';
import { Newspaper, Maximize2, X } from 'lucide-react';
import { PRESS_QUOTES, type Lang } from '../data/portfolioData';

interface PressSectionProps {
  lang: Lang;
}

export function PressSection({ lang }: PressSectionProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [zoomed]);

  return (
    <section id="imprensa" className="section press-section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker" style={{ color: 'var(--ocean-prussian)' }}>
              <Newspaper size={13} />
              <span>{lang === 'pt' ? 'Imprensa & Arquivo' : 'Press & Archive'}</span>
            </span>
            <h2 className="section-title">
              {lang === 'pt' ? 'Jornal A Praça · 2024' : 'Jornal A Praça · 2024'}
            </h2>
          </div>
          <p className="section-desc">
            {lang === 'pt'
              ? 'Página dupla publicada em 19 de outubro de 2024 (Cidade · págs. 14–15, por Wandenberg Belém) cobrindo a instalação interativa em Iguatu-CE.'
              : 'Double-page feature published October 19, 2024 (City · pp. 14–15, by Wandenberg Belém) covering the interactive installation in Iguatu-CE.'}
          </p>
        </div>

        <div className="press-grid reveal">
          <div
            className="newspaper-frame"
            role="button"
            tabIndex={0}
            onClick={() => setZoomed(true)}
            onKeyDown={(e) => e.key === 'Enter' && setZoomed(true)}
            aria-label={lang === 'pt' ? 'Ampliar recorte do Jornal A Praça' : 'Zoom Jornal A Praça clipping'}
          >
            <img
              src="/assets/jornal-a-praca-retratos.webp"
              alt={
                lang === 'pt'
                  ? 'Matéria dupla no Jornal A Praça: Leonardo Macedo apresenta Retratos de um viajante'
                  : 'Double-page spread in Jornal A Praça: Leonardo Macedo presents Retratos de um viajante'
              }
              loading="lazy"
            />
            <div className="newspaper-bar">
              <span>A PRAÇA · IGUATU-CE · 19 OUT 2024</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 700, color: 'var(--ink)' }}>
                <Maximize2 size={13} />
                {lang === 'pt' ? 'Ampliar leitura' : 'Zoom spread'}
              </span>
            </div>
          </div>

          <div className="quotes-stack">
            {PRESS_QUOTES.map((q) => (
              <div key={q.text.pt.slice(0, 24)} className="quote-card">
                <blockquote>{q.text[lang]}</blockquote>
                <cite>{q.author}</cite>
                <small>{q.role[lang]}</small>
              </div>
            ))}
          </div>
        </div>
      </div>

      {zoomed && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Jornal A Praça"
          onClick={() => setZoomed(false)}
        >
          <div className="lightbox-simple" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
              <span>JORNAL A PRAÇA · 19 OUT 2024 · PÁGS. 14–15</span>
              <button type="button" className="chip-btn" onClick={() => setZoomed(false)}>
                <X size={14} />
                <span>{lang === 'pt' ? 'Fechar' : 'Close'}</span>
              </button>
            </div>
            <img
              src="/assets/jornal-a-praca-retratos.webp"
              alt="Jornal A Praça — páginas 14 e 15"
            />
          </div>
        </div>
      )}
    </section>
  );
}
