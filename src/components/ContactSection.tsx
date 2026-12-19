import { useState, type FormEvent } from 'react';
import { Copy, Check, ArrowUpRight, Mail, Send } from 'lucide-react';
import { SOCIAL_LINKS, type Lang } from '../data/portfolioData';

interface ContactSectionProps {
  lang: Lang;
}

export function ContactSection({ lang }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(lang === 'pt' ? 'Booking / DJ / VJ' : 'Booking / DJ / VJ');
  const [message, setMessage] = useState('');

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedEmail(value);
      window.setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      window.prompt(lang === 'pt' ? 'Copie o e-mail:' : 'Copy email:', value);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[Portfólio] ${topic} — ${name || 'Contato'}`);
    const body = encodeURIComponent(
      `${message}\n\n---\n${name}${email ? ` (${email})` : ''}`
    );
    window.location.href = `mailto:${SOCIAL_LINKS.emailBusiness}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="section contact-section">
      <img
        src="/assets/clouds-sky-texture.webp"
        alt=""
        aria-hidden="true"
        className="contact-bg"
        loading="lazy"
      />
      <div className="contact-scrim" aria-hidden="true" />

      <div className="container contact-inner">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker" style={{ color: 'var(--portal-blue-dark)' }}>
              <Mail size={13} />
              <span>{lang === 'pt' ? 'Contato & Links' : 'Contact & Links'}</span>
            </span>
            <h2 className="section-title" style={{ color: 'var(--portal-blue)' }}>
              {lang === 'pt' ? 'Vamos criar juntos' : "Let's collaborate"}
            </h2>
          </div>
          <p className="section-desc" style={{ color: '#1b2640' }}>
            {lang === 'pt'
              ? 'Disponível para exposições, trilhas sonoras, VJing, discotecagem, oficinas de glitch art, direção cênica e projetos audiovisuais.'
              : 'Available for exhibitions, soundtracks, VJing, DJ sets, glitch art workshops, scenic design, and audiovisual commissions.'}
          </p>
        </div>

        <div className="contact-grid reveal">
          <div className="contact-cards">
            {[
              { label: lang === 'pt' ? 'Comercial & Projetos' : 'Business & Booking', value: SOCIAL_LINKS.emailBusiness },
              { label: 'Trambolho Rec · Label', value: SOCIAL_LINKS.emailTrambolho },
            ].map((item) => (
              <div key={item.value} className="email-card">
                <div>
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                </div>
                <button
                  type="button"
                  className="chip-btn"
                  onClick={() => handleCopy(item.value)}
                  aria-label={`${lang === 'pt' ? 'Copiar' : 'Copy'} ${item.value}`}
                >
                  {copiedEmail === item.value ? <Check size={14} /> : <Copy size={14} />}
                  <span>
                    {copiedEmail === item.value
                      ? lang === 'pt'
                        ? 'Copiado'
                        : 'Copied'
                      : lang === 'pt'
                      ? 'Copiar'
                      : 'Copy'}
                  </span>
                </button>
              </div>
            ))}

            <div className="social-link-grid">
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="social-tile">
                <span>@leon.thewizard</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={SOCIAL_LINKS.spotify} target="_blank" rel="noreferrer" className="social-tile">
                <span>Spotify</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={SOCIAL_LINKS.soundcloudProfile} target="_blank" rel="noreferrer" className="social-tile">
                <span>SoundCloud</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="social-tile">
                <span>LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={SOCIAL_LINKS.instagramTrambolho} target="_blank" rel="noreferrer" className="social-tile">
                <span>@trambolho.rec</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={SOCIAL_LINKS.instagramBoate} target="_blank" rel="noreferrer" className="social-tile">
                <span>@boatefantasma</span>
                <ArrowUpRight size={15} />
              </a>
              <a href={SOCIAL_LINKS.instagramPlano} target="_blank" rel="noreferrer" className="social-tile">
                <span>Plano Aberto</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>{lang === 'pt' ? 'Enviar mensagem' : 'Send a message'}</h3>

            <div className="field-row">
              <div className="field">
                <label htmlFor="c-name">{lang === 'pt' ? 'Nome' : 'Name'}</label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'pt' ? 'Seu nome ou espaço' : 'Your name or venue'}
                />
              </div>
              <div className="field">
                <label htmlFor="c-email">E-mail</label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@exemplo.com"
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="c-topic">{lang === 'pt' ? 'Assunto' : 'Subject'}</label>
              <select id="c-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option>Booking / DJ / VJ</option>
                <option>{lang === 'pt' ? 'Exposição / Curadoria' : 'Exhibition / Curatorship'}</option>
                <option>{lang === 'pt' ? 'Trilha sonora / Áudio' : 'Soundtrack / Audio'}</option>
                <option>{lang === 'pt' ? 'Workshop / Arte-Educação' : 'Workshop / Art Education'}</option>
                <option>{lang === 'pt' ? 'Outro projeto' : 'Other project'}</option>
              </select>
            </div>

            <div className="field">
              <label htmlFor="c-msg">{lang === 'pt' ? 'Mensagem' : 'Message'}</label>
              <textarea
                id="c-msg"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  lang === 'pt'
                    ? 'Conte sobre o evento, data, local ou ideia...'
                    : 'Tell me about the exhibition, date, location, or idea...'
                }
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
              <Send size={15} />
              <span>{lang === 'pt' ? 'Abrir no e-mail' : 'Open email draft'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
