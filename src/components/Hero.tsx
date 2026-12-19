import { useState, useEffect, type MouseEvent } from 'react';
import { ArrowDownRight, Disc3, Sparkles } from 'lucide-react';
import { HERO_PERSONAS, type Lang } from '../data/portfolioData';

interface HeroProps {
  lang: Lang;
}

export function Hero({ lang }: HeroProps) {
  const [personaIdx, setPersonaIdx] = useState(0);
  const [rgbShift, setRgbShift] = useState({ x: 0, y: 0 });
  const [timecode, setTimecode] = useState('00:00:00');

  const persona = HERO_PERSONAS[personaIdx];

  useEffect(() => {
    const start = Date.now();
    const timer = window.setInterval(() => {
      const secs = Math.floor((Date.now() - start) / 1000);
      const hh = String(Math.floor(secs / 3600)).padStart(2, '0');
      const mm = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
      const ss = String(secs % 60).padStart(2, '0');
      setTimecode(`${hh}:${mm}:${ss}`);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const handleStageMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setRgbShift({ x: Math.round(relX * 14), y: Math.round(relY * 8) });
  };

  const resetShift = () => setRgbShift({ x: 0, y: 0 });

  return (
    <section id="top" className="hero" aria-label={lang === 'pt' ? 'Apresentação' : 'Hero'}>
      {/* Left: Portrait / Low-poly / Glitch Persona Stage */}
      <div className="hero-left">
        <div className="hero-viewfinder-top">
          <span className="rec-badge">
            <span className="rec-dot" aria-hidden="true" />
            REC · {timecode}
          </span>
          <span style={{ background: 'rgba(255,255,255,0.85)', padding: '0.2rem 0.45rem', border: '1px solid #111420' }}>
            SONY HANDYCAM MODE
          </span>
        </div>

        <div
          className="hero-portrait-stage"
          onMouseMove={handleStageMove}
          onMouseLeave={resetShift}
        >
          <img
            src={persona.src}
            alt={persona.alt[lang]}
            className={`hero-portrait-img persona-${persona.id}`}
            style={{ objectPosition: persona.objectPosition }}
          />
          <img
            src={persona.src}
            alt=""
            aria-hidden="true"
            className="hero-rgb-layer"
            style={{
              objectPosition: persona.objectPosition,
              transform: `${persona.id === 'lowpoly' ? 'scale(1.14) ' : ''}translate(${rgbShift.x}px, ${rgbShift.y}px)`,
              filter: 'hue-rotate(170deg) saturate(2)',
            }}
          />
          <img
            src={persona.src}
            alt=""
            aria-hidden="true"
            className="hero-rgb-layer"
            style={{
              objectPosition: persona.objectPosition,
              transform: `${persona.id === 'lowpoly' ? 'scale(1.14) ' : ''}translate(${-rgbShift.x}px, ${-rgbShift.y}px)`,
              filter: 'hue-rotate(-70deg) saturate(2)',
            }}
          />
        </div>

        <div className="hero-persona-bar">
          <div className="persona-tabs" role="tablist" aria-label={lang === 'pt' ? 'Alternar retrato' : 'Switch portrait'}>
            {HERO_PERSONAS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={personaIdx === i}
                className={`persona-tab ${personaIdx === i ? 'active' : ''}`}
                onClick={() => setPersonaIdx(i)}
              >
                {item.label[lang]}
              </button>
            ))}
          </div>
          <span className="persona-caption">{persona.caption[lang]}</span>
        </div>
      </div>

      {/* Right: Signature Sky-Cyan Pixel Poster */}
      <div className="hero-right">
        <img
          src="/assets/wizard-hat-wireframe.webp"
          alt=""
          aria-hidden="true"
          className="hero-wizard-watermark"
        />

        <div className="hero-meta-top">
          <span className="hero-coord">CRATEÚS · FORTALEZA · BROOKLYN NY</span>
          <span className="hero-coord">@LEON.THEWIZARD</span>
        </div>

        <div className="hero-center">
          <h1 className="hero-title">
            Leonardo
            <br />
            Macêdo
          </h1>

          <div className="hero-echo-row">
            <div className="hero-echo-stack" aria-hidden="true">
              <span>Portfolio</span>
              <span>Portfolio</span>
              <span>Portfolio</span>
            </div>

            <div className="hero-alias-box">
              The Wizard
              <small>NEODESCONSTRUTIVISTA</small>
            </div>
          </div>

          <div className="hero-disciplines">
            <span className="hero-discipline">AUDIO/VISUAL</span>
            <span className="hero-discipline">
              {lang === 'pt' ? 'PRODUÇÃO MUSICAL' : 'MUSIC PRODUCTION'}
            </span>
            <span className="hero-discipline">VIDEOART</span>
          </div>

          <p className="hero-lead">
            {lang === 'pt'
              ? 'O tutano de sua poética está na investigação em dispositivos digitais e analógicos — entre o mar e o sertão cearense.'
              : 'At the core of his poetics lies the investigation of digital and analog devices — between the sea and the Brazilian sertão.'}
          </p>
        </div>

        <div className="hero-cta-row">
          <a href="#obras" className="btn btn-primary">
            <ArrowDownRight size={16} />
            <span>{lang === 'pt' ? 'Ver Obras & Exposições' : 'Explore Works'}</span>
          </a>
          <a href="#lab" className="btn btn-yellow">
            <Sparkles size={16} />
            <span>{lang === 'pt' ? 'Glitch Lab' : 'Glitch Lab'}</span>
          </a>
          <a href="#som" className="btn btn-ghost">
            <Disc3 size={16} />
            <span>{lang === 'pt' ? 'Ouvir Singles' : 'Listen'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
