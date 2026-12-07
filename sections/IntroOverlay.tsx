'use client';

import { useEffect, useState } from 'react';
import { CREATOR_PROFILE, PROJECTS } from '@/data/projects';

export function IntroOverlay() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'gone'>('visible');
  const [counter, setCounter] = useState(0);
  const [progressScale, setProgressScale] = useState(0);

  const triggerExit = () => {
    setPhase((prev) => (prev === 'gone' ? 'gone' : 'exiting'));
    setTimeout(() => {
      setPhase('gone');
      try {
        sessionStorage.setItem('knoxx_intro_seen', '1');
      } catch {
        // ignore storage errors
      }
    }, 480);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('nointro') === '1') {
      setPhase('gone');
      return;
    }

    const forceReplay = params.get('intro') === '1';
    try {
      if (!forceReplay && sessionStorage.getItem('knoxx_intro_seen') === '1') {
        setPhase('gone');
        return;
      }
    } catch {
      // ignore
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCounter(100);
      setProgressScale(1);
      const t = setTimeout(triggerExit, 350);
      return () => clearTimeout(t);
    }

    const duration = 1150;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounter(Math.round(eased * 100));
      setProgressScale(eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(triggerExit, 220);
      }
    };

    raf = requestAnimationFrame(tick);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') triggerExit();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  if (phase === 'gone') return null;

  return (
    <div
      id="intro-overlay"
      role="dialog"
      aria-label="KNOXX ZONE Loading Intro"
      className="fixed inset-0 z-50 bg-surface-dim text-on-surface flex flex-col justify-between overflow-hidden"
      style={{
        transition:
          phase === 'exiting'
            ? 'transform 460ms cubic-bezier(0.16, 1, 0.3, 1), opacity 360ms ease'
            : undefined,
        transform: phase === 'exiting' ? 'translateY(-100%)' : 'translateY(0%)',
        opacity: phase === 'exiting' ? 0 : 1,
      }}
    >
      {/* Minimal Top Coordinates */}
      <header className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl flex items-center justify-between">
        <span className="font-label text-label-md uppercase text-on-surface">
          {CREATOR_PROFILE.brand}
        </span>
        <span className="font-label text-label-md uppercase text-on-surface-variant tabular-nums">
          {CREATOR_PROFILE.archiveVersion}
        </span>
      </header>

      {/* Central Masked Wordmark Reveal */}
      <main className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-lg py-section">
        <div className="overflow-hidden">
          <h1 className="motion-mask-reveal font-display text-display-xl-mobile sm:text-display-lg md:text-display-xl uppercase text-on-surface tracking-tight text-balance">
            KNOXX ZONE<span className="text-accent">®</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-baseline pt-gutter-md border-t border-outline-variant">
          <p className="md:col-span-6 font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
            A space for ideas that turn into things.
          </p>
          <div className="md:col-span-6 flex items-baseline justify-between md:justify-end gap-gutter-xl">
            <span
              id="intro-counter"
              className="font-display text-display-md-mobile md:text-display-md text-accent tabular-nums"
            >
              {String(counter).padStart(3, '0')}
            </span>
            <button
              id="intro-skip-btn"
              type="button"
              onClick={triggerExit}
              className="font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
            >
              Skip →
            </button>
          </div>
        </div>
      </main>

      {/* Razor-thin 1px Progress Line */}
      <footer className="w-full">
        <div className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin pb-gutter-md flex items-center justify-between">
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            INITIALIZING WORKSPACE
          </span>
          <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
            {PROJECTS.length} INDEXED WORKS
          </span>
        </div>
        <div className="w-full h-px bg-outline-variant relative overflow-hidden">
          <div
            id="intro-progress-line"
            className="w-full h-full bg-accent origin-left"
            style={{ transform: `scaleX(${progressScale})` }}
          />
        </div>
      </footer>
    </div>
  );
}
