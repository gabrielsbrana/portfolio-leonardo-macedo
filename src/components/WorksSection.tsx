import { useState, useEffect } from 'react';
import { Layers, X, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import { WORKS, type Lang, type WorkCategory, type WorkItem } from '../data/portfolioData';

interface WorksSectionProps {
  lang: Lang;
}

const FILTERS: { id: WorkCategory; pt: string; en: string }[] = [
  { id: 'all', pt: 'Todos', en: 'All' },
  { id: 'exhibitions', pt: 'Exposições', en: 'Exhibitions' },
  { id: 'sound', pt: 'Som & DJ', en: 'Sound & DJ' },
  { id: 'visual', pt: 'Pintura & Visual', en: 'Painting & Visual' },
  { id: 'education', pt: 'Oficinas & Técnico', en: 'Workshops & Tech' },
];

export function WorksSection({ lang }: WorksSectionProps) {
  const [filter, setFilter] = useState<WorkCategory>('all');
  const [selected, setSelected] = useState<WorkItem | null>(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const visibleWorks = filter === 'all' ? WORKS : WORKS.filter((w) => w.category === filter);

  const openWork = (work: WorkItem) => {
    setSelected(work);
    setSlideIdx(0);
  };

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
      if (e.key === 'ArrowRight' && selected.gallery.length > 1) {
        setSlideIdx((i) => (i + 1) % selected.gallery.length);
      }
      if (e.key === 'ArrowLeft' && selected.gallery.length > 1) {
        setSlideIdx((i) => (i - 1 + selected.gallery.length) % selected.gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="obras" className="section works-section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker" style={{ color: 'var(--portal-blue)' }}>
              <Layers size={13} />
              <span>{lang === 'pt' ? 'Arquivo Selecionado' : 'Selected Archive'}</span>
            </span>
            <h2 className="section-title">
              {lang === 'pt' ? 'Obras & Exposições' : 'Works & Exhibitions'}
            </h2>
          </div>
          <p className="section-desc">
            {lang === 'pt'
              ? 'Instalações interativas, exposições no Brasil e em Nova York, pintura a óleo, trilha sonora de museu, oficinas e produção de pistas.'
              : 'Interactive installations, exhibitions in Brazil and New York, oil painting, museum soundtracks, workshops, and club production.'}
          </p>
        </div>

        <div className="filter-bar reveal" role="group" aria-label={lang === 'pt' ? 'Filtrar obras' : 'Filter works'}>
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-btn ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {f[lang]}
            </button>
          ))}
        </div>

        <div className="works-grid">
          {visibleWorks.map((work, idx) => {
            const isWide = filter === 'all' && (idx === 0 || work.id === 'retratos-viajante');
            return (
              <button
                key={work.id}
                type="button"
                className={`work-card tone-${work.tone ?? 'paper'} ${isWide ? 'featured-wide' : ''} reveal is-visible`}
                onClick={() => openWork(work)}
              >
                <div className={`work-card-media ${work.coverAspect === 'portrait' && !isWide ? 'aspect-portrait' : ''}`}>
                  <img
                    src={work.cover}
                    alt={work.coverAlt[lang]}
                    loading="lazy"
                    style={
                      work.id === 'antropocenas-r3mix'
                        ? { objectPosition: 'center 35%' }
                        : work.id === 'orbita-blue'
                        ? { objectPosition: 'center 25%' }
                        : undefined
                    }
                  />
                  <span className="work-index-badge">{work.index}</span>
                  <span className="work-year-badge">{work.year}</span>
                </div>

                <div className="work-card-body">
                  <div className="work-card-meta">{work.location}</div>
                  <h3 className="work-card-title">{work.title[lang]}</h3>
                  <p className="work-card-sub">{work.subtitle[lang]}</p>
                  <div className="work-tags">
                    {work.tags.map((tag) => (
                      <span key={tag} className="work-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Rich Case-Study Modal */}
      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.title[lang]}
          onClick={() => setSelected(null)}
        >
          <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="modal-topbar">
              <span className="modal-topbar-meta">
                {selected.index} · {selected.year} · {selected.location}
              </span>
              <button
                type="button"
                className="chip-btn"
                onClick={() => setSelected(null)}
                aria-label={lang === 'pt' ? 'Fechar' : 'Close'}
              >
                <X size={15} />
                <span>{lang === 'pt' ? 'Fechar' : 'Close'}</span>
              </button>
            </div>

            <div className="modal-body">
              <div className="modal-media-pane">
                <img
                  src={selected.gallery[slideIdx].src}
                  alt={selected.gallery[slideIdx].alt[lang]}
                />

                {selected.gallery[slideIdx].caption && (
                  <p className="modal-caption">{selected.gallery[slideIdx].caption?.[lang]}</p>
                )}

                {selected.gallery.length > 1 && (
                  <>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem' }}>
                      <button
                        type="button"
                        className="chip-btn"
                        onClick={() =>
                          setSlideIdx((i) => (i - 1 + selected.gallery.length) % selected.gallery.length)
                        }
                        aria-label={lang === 'pt' ? 'Anterior' : 'Previous'}
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#fff', alignSelf: 'center' }}>
                        {slideIdx + 1} / {selected.gallery.length}
                      </span>
                      <button
                        type="button"
                        className="chip-btn"
                        onClick={() => setSlideIdx((i) => (i + 1) % selected.gallery.length)}
                        aria-label={lang === 'pt' ? 'Próxima' : 'Next'}
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>

                    <div className="modal-thumbs">
                      {selected.gallery.map((img, i) => (
                        <button
                          key={img.src}
                          type="button"
                          className={`modal-thumb ${i === slideIdx ? 'active' : ''}`}
                          onClick={() => setSlideIdx(i)}
                          aria-label={`${i + 1}`}
                        >
                          <img src={img.src} alt="" />
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="modal-info-pane">
                <div>
                  <span className="modal-info-role">{selected.role[lang]}</span>
                </div>
                <h2>{selected.title[lang]}</h2>
                <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.58 }}>
                  {selected.description[lang]}
                </p>

                {selected.details && (
                  <ul className="modal-details-list">
                    {selected.details.map((d) => (
                      <li key={d.pt}>{d[lang]}</li>
                    ))}
                  </ul>
                )}

                {selected.credits && <div className="modal-credits">{selected.credits}</div>}

                <div className="work-tags" style={{ marginTop: 0 }}>
                  {selected.tags.map((t) => (
                    <span key={t} className="work-tag">
                      {t}
                    </span>
                  ))}
                </div>

                {selected.externalLink && (
                  <a
                    href={selected.externalLink.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                    style={{ alignSelf: 'flex-start', marginTop: 'auto' }}
                  >
                    <span>{selected.externalLink.label[lang]}</span>
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
