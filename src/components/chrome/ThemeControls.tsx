import { useEffect, useState } from 'react';
import { Sun, Moon, Eye, Volume2, VolumeX } from 'lucide-react';
import { isSoundEnabled, setSoundEnabled, playChime, playTick } from '@/lib/sound';

export default function ThemeControls() {
  const [light, setLight] = useState(false);
  const [cvd, setCvd] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setLight(document.documentElement.classList.contains('light'));
    setCvd(document.documentElement.getAttribute('data-palette') === 'cvd');
    setSoundOn(isSoundEnabled());

    const onSoundSync = (e: Event) => {
      const d = (e as CustomEvent<{ enabled: boolean }>).detail;
      if (d) setSoundOn(d.enabled);
    };
    window.addEventListener('pk-sound-change', onSoundSync);
    return () => window.removeEventListener('pk-sound-change', onSoundSync);
  }, []);

  const toggleTheme = () => {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle('light', next);
    localStorage.setItem('pk-theme', next ? 'light' : 'dark');
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', next ? '#F4F3EF' : '#141414');
    window.dispatchEvent(new CustomEvent('pk-theme-change'));
    playChime();
  };

  const toggleCvd = () => {
    const next = !cvd;
    setCvd(next);
    if (next) {
      document.documentElement.setAttribute('data-palette', 'cvd');
      localStorage.setItem('pk-palette', 'cvd');
    } else {
      document.documentElement.removeAttribute('data-palette');
      localStorage.setItem('pk-palette', 'default');
    }
    window.dispatchEvent(new CustomEvent('pk-theme-change'));
    playTick();
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) {
      setTimeout(() => playChime(), 15);
    }
  };

  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={toggleSound}
        title={soundOn ? 'Sound effects ON (click to mute UI audio)' : 'Sound effects muted (click to enable subtle UI audio)'}
        aria-label="Toggle subtle UI sound effects"
        aria-pressed={soundOn}
        className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer"
        style={{
          background: soundOn ? 'var(--neutral-wash)' : 'transparent',
          color: soundOn ? 'var(--accent-ink)' : 'var(--fg-3)',
          boxShadow: `inset 0 0 0 var(--hair-w) ${soundOn ? 'var(--accent-edge)' : 'var(--hair)'}`,
        }}
      >
        {mounted && !soundOn ? <VolumeX size={13} strokeWidth={2} /> : <Volume2 size={13} strokeWidth={2} />}
      </button>

      <button
        type="button"
        onClick={toggleCvd}
        title={cvd ? 'Colour-blind Blue/Orange palette ON (click for Emerald/Crimson)' : 'Switch to Colour-blind Blue/Orange palette'}
        aria-label="Toggle colour-blind friendly palette"
        aria-pressed={cvd}
        className="inline-flex h-8 items-center gap-1 rounded-full px-2.5 text-[11px] font-medium transition-colors cursor-pointer"
        style={{
          background: cvd ? 'var(--info-wash)' : 'var(--neutral-wash)',
          color: cvd ? 'var(--info)' : 'var(--fg-2)',
          boxShadow: `inset 0 0 0 var(--hair-w) ${cvd ? 'var(--info-edge)' : 'var(--hair)'}`,
        }}
      >
        <Eye size={13} strokeWidth={2} />
        <span className="hidden xl:inline">CVD</span>
      </button>

      <button
        type="button"
        onClick={toggleTheme}
        title={light ? 'Switch to Obsidian Dark Mode' : 'Switch to Warm Alabaster Light Mode'}
        aria-label="Toggle dark and light theme"
        className="inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors cursor-pointer"
        style={{
          background: 'var(--neutral-wash)',
          color: 'var(--fg)',
          boxShadow: 'inset 0 0 0 var(--hair-w) var(--hair)',
        }}
      >
        {mounted && light ? <Moon size={14} strokeWidth={1.9} /> : <Sun size={14} strokeWidth={1.9} />}
      </button>
    </div>
  );
}
