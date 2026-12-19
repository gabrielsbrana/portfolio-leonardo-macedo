import { useState } from 'react';
import { Menu, X, Tv, Zap, Sparkles } from 'lucide-react';
import type { Lang, SignalMode } from '../data/portfolioData';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  signalMode: SignalMode;
  onChangeSignal: (mode: SignalMode) => void;
}

const NAV_ITEMS = [
  { href: '#bio', pt: 'Bio', en: 'Bio' },
  { href: '#obras', pt: 'Obras', en: 'Works' },
  { href: '#lab', pt: 'Glitch & Som', en: 'Glitch & Sound' },
  { href: '#imprensa', pt: 'Imprensa', en: 'Press' },
  { href: '#contato', pt: 'Contato', en: 'Contact' },
];

export function Header({ lang, onToggleLang, signalMode, onChangeSignal }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const cycleSignal = () => {
    const order: SignalMode[] = ['clean', 'crt', 'glitch'];
    const next = order[(order.indexOf(signalMode) + 1) % order.length];
    onChangeSignal(next);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand-mark" aria-label="Leonardo Macêdo — @leon.thewizard">
          <span className="brand-dot" aria-hidden="true" />
          <span>@leon.thewizard</span>
        </a>

        <nav className="main-nav" aria-label={lang === 'pt' ? 'Navegação principal' : 'Main navigation'}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href}>
              {item[lang]}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className={`chip-btn ${signalMode !== 'clean' ? 'active' : ''}`}
            onClick={cycleSignal}
            title={
              lang === 'pt'
                ? 'Alternar textura visual: Limpo / CRT / Glitch'
                : 'Toggle visual signal: Clean / CRT / Glitch'
            }
          >
            {signalMode === 'clean' && <Sparkles size={13} />}
            {signalMode === 'crt' && <Tv size={13} />}
            {signalMode === 'glitch' && <Zap size={13} />}
            <span>{signalMode.toUpperCase()}</span>
          </button>

          <button
            type="button"
            className="chip-btn lang-btn"
            onClick={onToggleLang}
            aria-label={lang === 'pt' ? 'Switch to English' : 'Mudar para Português'}
          >
            {lang === 'pt' ? 'EN' : 'PT'}
          </button>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={lang === 'pt' ? 'Abrir menu' : 'Toggle menu'}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer ${menuOpen ? 'open' : ''}`}>
        <nav aria-label={lang === 'pt' ? 'Menu móvel' : 'Mobile menu'}>
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item[lang]}
            </a>
          ))}
        </nav>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {(['clean', 'crt', 'glitch'] as SignalMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              className={`chip-btn ${signalMode === mode ? 'active' : ''}`}
              onClick={() => onChangeSignal(mode)}
            >
              {mode.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
