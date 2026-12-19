import { Compass } from 'lucide-react';
import { BIO_TIMELINE, KEYWORDS, SOFTWARE_STACK, type Lang } from '../data/portfolioData';

interface BioSectionProps {
  lang: Lang;
}

export function BioSection({ lang }: BioSectionProps) {
  return (
    <section id="bio" className="section bio-section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">
              <Compass size={13} />
              <span>{lang === 'pt' ? 'Poética & Trajetória' : 'Poetics & Biography'}</span>
            </span>
            <h2 className="section-title">
              {lang === 'pt' ? 'Mar, Sertão & Sinal' : 'Sea, Sertão & Signal'}
            </h2>
          </div>
          <p className="section-desc">
            {lang === 'pt'
              ? 'Artista, entusiasta, neodesconstrutivista. Pesquisa atravessada por pedagogia, teatro, síntese sonora, vídeo feedback e cultura de pista.'
              : 'Artist, enthusiast, neo-deconstructivist. Practice crossing pedagogy, theater, sound synthesis, analog video feedback, and club culture.'}
          </p>
        </div>

        {/* Sea Horizon Feature Banner (Page 04 homage) */}
        <div className="bio-sea-banner reveal">
          <img
            src="/assets/sea-horizon-bio.webp"
            alt={
              lang === 'pt'
                ? 'Entardecer no litoral com píer e figura caminhando na areia'
                : 'Dusk at the coast with pier and figure walking along the shoreline'
            }
            loading="lazy"
          />
          <div className="bio-sea-scrim" aria-hidden="true" />
          <div className="bio-sea-content">
            <div className="bio-sea-kicker">
              {lang === 'pt' ? 'CRATEÚS · SERTÃO DOS INHAMUNS (CE)' : 'CRATEÚS · SERTÃO DOS INHAMUNS (CE)'}
            </div>
            <p className="bio-sea-quote">
              {lang === 'pt' ? (
                <>
                  “Natural de Crateús, entre dispositivos <mark>digitais e analógicos</mark>, o mar e o sertão cearense.”
                </>
              ) : (
                <>
                  “Born in Crateús — recycling noises, moving between <mark>digital and analog</mark> devices, the sea and the sertão.”
                </>
              )}
            </p>
          </div>
        </div>

        <div className="bio-grid">
          {/* Left: Verified Trajectory */}
          <div className="bio-card reveal">
            <h3>{lang === 'pt' ? 'Formação & Atuação' : 'Background & Practice'}</h3>
            <ul className="timeline-list">
              {BIO_TIMELINE.map((item) => (
                <li key={item.tag + item.place.pt} className="timeline-item">
                  <span className="timeline-tag">{item.tag}</span>
                  <div>
                    <div className="timeline-title">{item.title[lang]}</div>
                    <div className="timeline-place">{item.place[lang]}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Wizard persona + @trambolho.rec tools */}
          <div className="bio-side-stack">
            <div className="wizard-card reveal">
              <img
                src="/assets/wizard-hat-wireframe.webp"
                alt={
                  lang === 'pt'
                    ? 'Ilustração de chapéu de mago com linhas vetoriais irradiando'
                    : 'Wizard hat illustration with radiating wireframe lines'
                }
                loading="lazy"
              />
              <div>
                <h4>Leon, the Wizard</h4>
                <p>
                  {lang === 'pt'
                    ? '“He is the player special.” Investiga a imagem pelas lentes de uma Sony Handycam, glitch art e feedback analógico de vídeo, enquanto constrói paisagens sonoras e sets de pista.'
                    : '“He is the player special.” Investigates the image through a Sony Handycam lens, glitch art, and analog video feedback while crafting soundscapes and club DJ sets.'}
                </p>
              </div>
            </div>

            <div className="bio-card reveal">
              <h3>{lang === 'pt' ? 'Ferramentas · @trambolho.rec' : 'Toolkit · @trambolho.rec'}</h3>
              <div className="software-grid">
                {SOFTWARE_STACK.map((tool) => (
                  <div key={tool.name} className="software-item">
                    <strong>{tool.name}</strong>
                    <span>{tool.role[lang]}</span>
                  </div>
                ))}
              </div>
              <div className="keyword-wrap" aria-label={lang === 'pt' ? 'Linguagens e palavras-chave' : 'Keywords'}>
                {KEYWORDS.map((kw) => (
                  <span key={kw.pt} className="keyword-pill">
                    {kw[lang]}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
