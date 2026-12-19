import { useState, useEffect, useRef, useCallback, type ChangeEvent } from 'react';
import {
  Shuffle,
  RotateCcw,
  Download,
  Upload,
  Play,
  Square,
  ExternalLink,
  Zap,
  Volume2,
} from 'lucide-react';
import {
  GLITCH_PRESETS,
  MIXTAPE_TRACKLIST,
  SOCIAL_LINKS,
  TRACKS,
  type Lang,
} from '../data/portfolioData';

interface GlitchAndSoundProps {
  lang: Lang;
}

const SYNTH_CHORDS = [
  { id: 'sertao', label: 'Sertão', freqs: [146.83, 220.0, 261.63, 329.63] }, // Dm7
  { id: 'mare', label: 'Maré', freqs: [174.61, 220.0, 261.63, 329.63] }, // Fmaj7
  { id: 'fantasma', label: 'Fantasma', freqs: [123.47, 185.0, 220.0, 293.66] }, // Bm7
  { id: 'ruina', label: 'Ruína', freqs: [130.81, 196.0, 246.94, 293.66] }, // Cmaj9
];

export function GlitchAndSoundSection({ lang }: GlitchAndSoundProps) {
  // === GLITCH LAB STATE ===
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sourceImgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [presetSrc, setPresetSrc] = useState(GLITCH_PRESETS[0].src);
  const [activePreset, setActivePreset] = useState(GLITCH_PRESETS[0].id);
  const [sortAmt, setSortAmt] = useState(28);
  const [rgbAmt, setRgbAmt] = useState(10);
  const [scanAmt, setScanAmt] = useState(22);
  const [posterAmt, setPosterAmt] = useState(0);
  const [seed, setSeed] = useState(7);

  // === WEB AUDIO SYNTH STATE ===
  const [isPlaying, setIsPlaying] = useState(false);
  const [chordId, setChordId] = useState('sertao');
  const [cutoff, setCutoff] = useState(920);
  const [volume, setVolume] = useState(0.28);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const scopeRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number>(0);

  const renderGlitch = useCallback(() => {
    const canvas = canvasRef.current;
    const img = sourceImgRef.current;
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const maxW = 680;
    const scale = Math.min(1, maxW / img.naturalWidth);
    const w = Math.max(160, Math.round(img.naturalWidth * scale));
    const h = Math.max(120, Math.round(img.naturalHeight * scale));
    canvas.width = w;
    canvas.height = h;

    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.drawImage(img, 0, 0, w, h);
    const imgData = ctx.getImageData(0, 0, w, h);
    const src = imgData.data;
    const out = new Uint8ClampedArray(src);

    // Deterministic pseudo-random based on seed
    let rng = seed * 16807 % 2147483647;
    const rand = () => {
      rng = (rng * 16807) % 2147483647;
      return (rng - 1) / 2147483646;
    };

    // 1. Horizontal row pixel sorting (inspired by page 07 glitch poster)
    if (sortAmt > 0) {
      const thresh = Math.round(255 - sortAmt * 2.1);
      for (let y = 0; y < h; y++) {
        if (rand() < 0.12 + sortAmt / 220) {
          const rowStart = y * w * 4;
          const segStart = Math.floor(rand() * w * 0.45);
          const segLen = Math.floor((0.18 + rand() * 0.52) * w * (sortAmt / 75));
          const segEnd = Math.min(w, segStart + segLen);
          if (segEnd - segStart > 4) {
            const pixels: [number, number, number, number][] = [];
            for (let x = segStart; x < segEnd; x++) {
              const idx = rowStart + x * 4;
              const lum = 0.299 * src[idx] + 0.587 * src[idx + 1] + 0.114 * src[idx + 2];
              if (lum > thresh - 65) {
                pixels.push([src[idx], src[idx + 1], src[idx + 2], lum]);
              }
            }
            if (pixels.length > 2) {
              pixels.sort((a, b) => a[3] - b[3]);
              let k = 0;
              for (let x = segStart; x < segEnd && k < pixels.length; x++) {
                const idx = rowStart + x * 4;
                const lum = 0.299 * src[idx] + 0.587 * src[idx + 1] + 0.114 * src[idx + 2];
                if (lum > thresh - 65) {
                  out[idx] = pixels[k][0];
                  out[idx + 1] = pixels[k][1];
                  out[idx + 2] = pixels[k][2];
                  k++;
                }
              }
            }
          }
        }
      }
    }

    // 2. Scanline tracking drift & dark CRT lines
    const bandOffsets = new Int16Array(h);
    if (scanAmt > 0) {
      let y = 0;
      while (y < h) {
        const bandH = Math.max(4, Math.floor(rand() * 28));
        const shift = rand() < scanAmt / 115 ? Math.round((rand() - 0.5) * scanAmt * 1.4) : 0;
        for (let yy = y; yy < Math.min(h, y + bandH); yy++) {
          bandOffsets[yy] = shift;
        }
        y += bandH;
      }
    }

    const baseCopy = new Uint8ClampedArray(out);
    const shiftR = Math.round(rgbAmt * 1.2);
    const shiftB = -Math.round(rgbAmt * 1.2);
    const levels = posterAmt > 0 ? Math.max(2, Math.round(12 - posterAmt * 0.1)) : 0;
    const step = levels > 0 ? 255 / (levels - 1) : 1;

    for (let y = 0; y < h; y++) {
      const scanDim = scanAmt > 10 && y % 3 === 0 ? 1 - scanAmt / 340 : 1;
      const bOff = bandOffsets[y];
      const row = y * w;
      for (let x = 0; x < w; x++) {
        const rx = (x + shiftR + bOff + w * 2) % w;
        const gx = (x + bOff + w * 2) % w;
        const bx = (x + shiftB + bOff + w * 2) % w;

        let r = baseCopy[(row + rx) * 4];
        let g = baseCopy[(row + gx) * 4 + 1];
        let b = baseCopy[(row + bx) * 4 + 2];

        if (levels > 0) {
          r = Math.round(r / step) * step;
          g = Math.round(g / step) * step;
          b = Math.round(b / step) * step;
        }

        const dst = (row + x) * 4;
        out[dst] = r * scanDim;
        out[dst + 1] = g * scanDim;
        out[dst + 2] = b * scanDim;
        out[dst + 3] = 255;
      }
    }

    imgData.data.set(out);
    ctx.putImageData(imgData, 0, 0);
  }, [sortAmt, rgbAmt, scanAmt, posterAmt, seed]);

  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      sourceImgRef.current = img;
      renderGlitch();
    };
    img.src = presetSrc;
  }, [presetSrc, renderGlitch]);

  useEffect(() => {
    renderGlitch();
  }, [renderGlitch]);

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setActivePreset('upload');
    setPresetSrc(url);
  };

  const handleRandomize = () => {
    setSortAmt(Math.floor(15 + Math.random() * 80));
    setRgbAmt(Math.floor(4 + Math.random() * 28));
    setScanAmt(Math.floor(10 + Math.random() * 65));
    setPosterAmt(Math.random() > 0.55 ? Math.floor(20 + Math.random() * 60) : 0);
    setSeed((s) => s + 13);
  };

  const handleReset = () => {
    setSortAmt(0);
    setRgbAmt(0);
    setScanAmt(0);
    setPosterAmt(0);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `leon-wizard-glitch-${activePreset}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // === WEB AUDIO SYNTH ===
  const stopSynth = useCallback(() => {
    window.cancelAnimationFrame(rafRef.current);
    oscsRef.current.forEach((o) => {
      try {
        o.stop();
      } catch {
        // already stopped
      }
    });
    oscsRef.current = [];
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const drawScope = useCallback(() => {
    const canvas = scopeRef.current;
    const analyser = analyserRef.current;
    if (!canvas || !analyser) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const buffer = new Uint8Array(analyser.frequencyBinCount);
    const loop = () => {
      analyser.getByteTimeDomainData(buffer);
      ctx.fillStyle = '#070610';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(169, 235, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      ctx.strokeStyle = '#48CDB9';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      const sliceW = canvas.width / buffer.length;
      let x = 0;
      for (let i = 0; i < buffer.length; i++) {
        const v = buffer[i] / 128.0;
        const y = (v * canvas.height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceW;
      }
      ctx.stroke();
      rafRef.current = window.requestAnimationFrame(loop);
    };
    loop();
  }, []);

  const startSynth = (selectedChordId = chordId) => {
    stopSynth();
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(Math.max(0.01, volume), ctx.currentTime + 0.5);
    gainRef.current = masterGain;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, ctx.currentTime);
    filter.Q.setValueAtTime(2.4, ctx.currentTime);
    filterRef.current = filter;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyserRef.current = analyser;

    filter.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    // Subtle analog tape wobble LFO
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.28;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const chord = SYNTH_CHORDS.find((c) => c.id === selectedChordId) ?? SYNTH_CHORDS[0];
    const oscs: OscillatorNode[] = [lfo];
    chord.freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.detune.setValueAtTime((idx - 1.5) * 9, ctx.currentTime);

      const g = ctx.createGain();
      g.gain.value = 0.14;
      osc.connect(g);
      g.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    oscsRef.current = oscs;
    setIsPlaying(true);
    drawScope();
  };

  useEffect(() => {
    if (filterRef.current && audioCtxRef.current) {
      filterRef.current.frequency.setTargetAtTime(cutoff, audioCtxRef.current.currentTime, 0.08);
    }
  }, [cutoff]);

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(Math.max(0.01, volume), audioCtxRef.current.currentTime, 0.08);
    }
  }, [volume]);

  useEffect(() => {
    return () => stopSynth();
  }, [stopSynth]);

  // Static idle wave on oscilloscope
  useEffect(() => {
    if (isPlaying || !scopeRef.current) return;
    const canvas = scopeRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#070610';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(169, 235, 255, 0.32)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let x = 0; x < canvas.width; x++) {
      const y = canvas.height / 2 + Math.sin(x * 0.035) * 14 * Math.sin((x / canvas.width) * Math.PI);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }, [isPlaying]);

  const handleChord = (id: string) => {
    setChordId(id);
    if (isPlaying) {
      startSynth(id);
    }
  };

  return (
    <section id="lab" className="section night-section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker">
              <Zap size={13} />
              <span>{lang === 'pt' ? 'Boate Fantasma · Laboratório' : 'Boate Fantasma · Lab'}</span>
            </span>
            <h2 className="section-title">
              {lang === 'pt' ? 'Glitch Art Lab' : 'Glitch Art Lab'}
            </h2>
          </div>
          <p className="section-desc">
            {lang === 'pt'
              ? 'Inspirado no workshop de introdução à glitch art. Experimente pixel sorting, desvio RGB e rastreio CRT diretamente sobre as obras — ou envie sua própria foto.'
              : 'Inspired by his intro to glitch art workshop. Experiment with pixel sorting, RGB channel drift, and CRT scanlines directly on his artworks — or upload your own photo.'}
          </p>
        </div>

        {/* Interactive Glitch Lab */}
        <div className="glitch-lab-grid reveal">
          <div className="glitch-stage">
            <div className="glitch-canvas-wrap">
              <canvas
                ref={canvasRef}
                aria-label={lang === 'pt' ? 'Canvas interativo de glitch art' : 'Interactive glitch art canvas'}
              />
            </div>

            <div className="glitch-presets">
              {GLITCH_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`glitch-preset-btn ${activePreset === p.id ? 'active' : ''}`}
                  onClick={() => {
                    setActivePreset(p.id);
                    setPresetSrc(p.src);
                  }}
                >
                  {p.label[lang]}
                </button>
              ))}
              <button
                type="button"
                className="glitch-preset-btn"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={12} style={{ marginRight: 4, verticalAlign: '-2px' }} />
                {lang === 'pt' ? 'Enviar foto' : 'Upload'}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="sr-only"
              />
            </div>
          </div>

          <div className="glitch-controls">
            <h3>{lang === 'pt' ? 'Controles de Sinal' : 'Signal Controls'}</h3>

            <div className="slider-group">
              <label htmlFor="s-sort">
                <span>Pixel Sort</span>
                <span>{sortAmt}%</span>
              </label>
              <input
                id="s-sort"
                type="range"
                min={0}
                max={100}
                value={sortAmt}
                onChange={(e) => setSortAmt(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label htmlFor="s-rgb">
                <span>RGB Drift</span>
                <span>{rgbAmt}px</span>
              </label>
              <input
                id="s-rgb"
                type="range"
                min={0}
                max={36}
                value={rgbAmt}
                onChange={(e) => setRgbAmt(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label htmlFor="s-scan">
                <span>Scanline / CRT</span>
                <span>{scanAmt}%</span>
              </label>
              <input
                id="s-scan"
                type="range"
                min={0}
                max={100}
                value={scanAmt}
                onChange={(e) => setScanAmt(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label htmlFor="s-post">
                <span>Posterize</span>
                <span>{posterAmt}%</span>
              </label>
              <input
                id="s-post"
                type="range"
                min={0}
                max={100}
                value={posterAmt}
                onChange={(e) => setPosterAmt(Number(e.target.value))}
              />
            </div>

            <div className="glitch-action-row">
              <button type="button" className="night-btn" onClick={handleRandomize}>
                <Shuffle size={14} />
                <span>{lang === 'pt' ? 'Sortear' : 'Random'}</span>
              </button>
              <button type="button" className="night-btn" onClick={handleReset}>
                <RotateCcw size={14} />
                <span>{lang === 'pt' ? 'Limpar' : 'Reset'}</span>
              </button>
            </div>

            <button type="button" className="night-btn accent" onClick={handleDownload}>
              <Download size={15} />
              <span>{lang === 'pt' ? 'Baixar PNG' : 'Download PNG'}</span>
            </button>
          </div>
        </div>

        {/* Som & Discografia + Mini Synth */}
        <div id="som" className="sound-grid reveal">
          {/* Spotify / Singles */}
          <div className="sound-panel">
            <div className="sound-panel-header">
              <h3>Leon, the Wizard · Spotify</h3>
              <a
                href={SOCIAL_LINKS.spotify}
                target="_blank"
                rel="noreferrer"
                className="night-btn"
              >
                <span>Spotify</span>
                <ExternalLink size={13} />
              </a>
            </div>

            <div className="track-list">
              {TRACKS.map((t) => (
                <div key={t.id} className="track-row">
                  <div>
                    <strong>{t.title}</strong>
                    <span>{t.genre}</span>
                  </div>
                  <span className="track-dur">{t.duration}</span>
                </div>
              ))}
            </div>

            <div className="spotify-embed-wrap">
              <iframe
                title="Spotify — Leon, the Wizard"
                src={SOCIAL_LINKS.spotifyEmbed}
                width="100%"
                height="152"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>

          {/* Interactive Web Audio Synth Pad */}
          <div className="sound-panel">
            <div className="sound-panel-header">
              <h3>
                <Volume2 size={18} style={{ verticalAlign: '-3px', marginRight: 6 }} />
                {lang === 'pt' ? 'Sintetizador Ambiente' : 'Ambient Synth Pad'}
              </h3>
              <button
                type="button"
                className={`night-btn ${isPlaying ? 'accent' : ''}`}
                onClick={() => (isPlaying ? stopSynth() : startSynth())}
              >
                {isPlaying ? <Square size={13} /> : <Play size={13} />}
                <span>{isPlaying ? 'STOP' : 'PLAY'}</span>
              </button>
            </div>

            <canvas
              ref={scopeRef}
              width={520}
              height={112}
              className="synth-scope"
              aria-label={lang === 'pt' ? 'Osciloscópio do sintetizador' : 'Synth oscilloscope'}
            />

            <div className="chord-grid" role="group" aria-label={lang === 'pt' ? 'Acordes' : 'Chords'}>
              {SYNTH_CHORDS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`chord-btn ${chordId === c.id ? 'active' : ''}`}
                  onClick={() => handleChord(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="slider-group" style={{ marginBottom: '0.85rem' }}>
              <label htmlFor="synth-cut">
                <span>Low-Pass Filter</span>
                <span>{cutoff} Hz</span>
              </label>
              <input
                id="synth-cut"
                type="range"
                min={220}
                max={3200}
                value={cutoff}
                onChange={(e) => setCutoff(Number(e.target.value))}
              />
            </div>

            <div className="slider-group">
              <label htmlFor="synth-vol">
                <span>Output Gain</span>
                <span>{Math.round(volume * 100)}%</span>
              </label>
              <input
                id="synth-vol"
                type="range"
                min={0.05}
                max={0.55}
                step={0.01}
                value={volume}
                onChange={(e) => setVolume(Number(e.target.value))}
              />
            </div>

            <p style={{ margin: '0.85rem 0 0', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--night-muted)' }}>
              {lang === 'pt'
                ? 'Homenagem à pesquisa em síntese analógica e digital (Platô Studio · Ableton Live).'
                : 'A live Web Audio tribute to his analog & digital synthesis research (Platô Studio · Ableton Live).'}
            </p>
          </div>
        </div>

        {/* SoundCloud Mixtape Embed */}
        <div className="soundcloud-panel reveal">
          <div className="sound-panel-header">
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--sky-cyan)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.25rem' }}>
                SOUNDCLOUD · SET / MIXTAPE
              </div>
              <h3>Leon, the Wizard — Magic Tricks Mixtape vol.1</h3>
            </div>
            <a
              href={SOCIAL_LINKS.soundcloud}
              target="_blank"
              rel="noreferrer"
              className="night-btn accent"
            >
              <span>SoundCloud</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="soundcloud-grid">
            <div className="soundcloud-embed-wrap">
              <iframe
                title="SoundCloud — Leon, the Wizard - Magic Tricks Mixtape vol.1"
                width="100%"
                height="340"
                scrolling="no"
                frameBorder="no"
                allow="autoplay; encrypted-media"
                loading="lazy"
                src={SOCIAL_LINKS.soundcloudEmbed}
              />
            </div>

            <div className="tracklist-box">
              <div className="tracklist-title">
                {lang === 'pt' ? 'Tracklist (12 faixas)' : 'Tracklist (12 tracks)'}
              </div>
              <ol className="mixtape-list">
                {MIXTAPE_TRACKLIST.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
