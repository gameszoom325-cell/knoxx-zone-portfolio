'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { getAllExperiments } from '@/lib/projects';
import { ExperimentEntry } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

export function ExperimentsSection() {
  const experiments = getAllExperiments();
  const [activeExp, setActiveExp] = useState<ExperimentEntry>(experiments[0]);
  const [swapKey, setSwapKey] = useState(0);
  const [sandboxOpen, setSandboxOpen] = useState(false);
  const [warpIntensity, setWarpIntensity] = useState(0.45);
  const ledgerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ledgerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ledger-row',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ledgerRef.current,
            start: 'top 84%',
            once: true,
          },
        }
      );
    }, ledgerRef);

    return () => ctx.revert();
  }, []);

  const activatePreview = (exp: ExperimentEntry) => {
    if (exp.id === activeExp.id) return;
    setActiveExp(exp);
    setSwapKey((k) => k + 1);
  };

  return (
    <section
      id="experiments"
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-xl border-b border-outline-variant"
    >
      {/* Lab Header (Stitch 06_experiments) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-end border-b border-outline-variant pb-gutter-lg">
        <div className="md:col-span-8 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-accent">
            04 // SANDBOX &amp; PROTOTYPES
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            EXPERIMENTS <span className="text-accent">(LAB)</span>
          </h2>
        </div>
        <div className="md:col-span-4">
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Small prototypes, UI/UX studies, creative shader explorations, and research evaluation harnesses separate from finished products.
          </p>
        </div>
      </div>

      {/* Asymmetrical Top Preview: 7-col Live Sketch Preview + 5-col Compact Description */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center border-b border-outline-variant pb-gutter-xl">
        <div className="md:col-span-7 aspect-video overflow-hidden bg-surface-dim group">
          <img
            key={swapKey}
            id="exp-preview-img"
            src={activeExp.image}
            alt={`${activeExp.title} experiment preview`}
            className="preview-swap w-full h-full object-cover transition-transform duration-media-hover ease-media-hover group-hover:scale-105"
          />
        </div>

        <div className="md:col-span-5 flex flex-col gap-gutter-md">
          <span id="exp-preview-kicker" className="font-label text-label-md uppercase text-accent">
            ACTIVE SKETCH // {activeExp.id}
          </span>
          <h3 id="exp-preview-title" className="font-headline text-headline-lg text-on-surface">
            {activeExp.title}
          </h3>
          <p id="exp-preview-desc" className="font-body text-body-md text-on-surface-variant text-pretty">
            {activeExp.description}
          </p>
          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            {activeExp.technologies.join(' · ')}
          </span>

          <div className="flex flex-wrap items-center gap-gutter-lg pt-1">
            {activeExp.sandboxKey === 'glsl-warp' ? (
              <button
                type="button"
                onClick={() => setSandboxOpen(true)}
                className="font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors duration-state-change"
              >
                → Launch Interactive Sandbox
              </button>
            ) : activeExp.external ? (
              <a
                href={activeExp.href}
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors duration-state-change"
              >
                → Inspect Source ↗
              </a>
            ) : (
              <Link
                href={activeExp.href}
                className="font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors duration-state-change"
              >
                → Inspect Technical Notes
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Compact Monospace Archive Ledger */}
      <div id="exp-ledger" ref={ledgerRef}>
        <div className="hidden md:grid grid-cols-12 gap-gutter-md py-gutter-sm border-b border-outline-variant text-on-surface-variant">
          <span className="col-span-1 font-label text-label-sm uppercase">NO.</span>
          <span className="col-span-3 font-label text-label-sm uppercase">TITLE</span>
          <span className="col-span-4 font-label text-label-sm uppercase">NOTE</span>
          <span className="col-span-2 font-label text-label-sm uppercase">CATEGORY</span>
          <span className="col-span-1 font-label text-label-sm uppercase">DATE</span>
          <span className="col-span-1 font-label text-label-sm uppercase text-right">OPEN</span>
        </div>

        {experiments.map((exp) => {
          const isSelected = exp.id === activeExp.id;
          return (
            <div
              key={exp.id}
              onMouseEnter={() => activatePreview(exp)}
              onFocus={() => activatePreview(exp)}
              className={`ledger-row grid grid-cols-1 md:grid-cols-12 gap-gutter-sm md:gap-gutter-md py-gutter-lg border-b border-outline-variant items-baseline transition-colors duration-state-change hover:bg-surface-container-low group ${
                isSelected ? 'bg-surface-container-low/60' : ''
              }`}
            >
              <span className="md:col-span-1 font-label text-label-md text-accent tabular-nums">
                {exp.num}
              </span>

              <button
                type="button"
                onClick={() => activatePreview(exp)}
                className="md:col-span-3 text-left font-headline text-headline-sm text-on-surface group-hover:text-accent transition-colors duration-state-change"
              >
                {exp.title}
              </button>

              <span className="md:col-span-4 font-body text-body-sm text-on-surface-variant">
                {exp.note}
              </span>

              <span className="md:col-span-2 font-label text-label-sm uppercase text-on-surface-variant">
                {exp.category}
              </span>

              <span className="md:col-span-1 font-label text-label-sm text-on-surface-variant tabular-nums">
                {exp.date}
              </span>

              <div className="md:col-span-1 flex md:justify-end">
                {exp.sandboxKey === 'glsl-warp' ? (
                  <button
                    type="button"
                    onClick={() => {
                      activatePreview(exp);
                      setSandboxOpen(true);
                    }}
                    aria-label={`Open ${exp.title} sandbox`}
                    className="font-label text-label-md uppercase text-accent inline-block transition-transform duration-state-change group-hover:translate-x-1"
                  >
                    →
                  </button>
                ) : exp.external ? (
                  <a
                    href={exp.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${exp.title} on GitHub`}
                    className="font-label text-label-md uppercase text-accent inline-block transition-transform duration-state-change group-hover:translate-x-1"
                  >
                    ↗
                  </a>
                ) : (
                  <Link
                    href={exp.href}
                    aria-label={`Inspect ${exp.title}`}
                    className="font-label text-label-md uppercase text-accent inline-block transition-transform duration-state-change group-hover:translate-x-1"
                  >
                    →
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Live Interactive Sandbox Modal for EXP_01 */}
      {sandboxOpen && (
        <div
          id="lab-sandbox-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Pointer Warp Shader Sandbox"
          className="fixed inset-0 z-50 bg-surface-dim/95 backdrop-blur-md flex items-center justify-center p-gutter-lg"
        >
          <div className="w-full max-w-4xl border border-outline-variant bg-surface p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
              <div>
                <span className="font-label text-label-sm uppercase text-accent">
                  EXP_01 // LIVE SANDBOX
                </span>
                <h3 className="font-headline text-headline-md text-on-surface">
                  Pointer Velocity Kinetic Grid
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close sandbox"
                onClick={() => setSandboxOpen(false)}
                className="w-10 h-10 inline-flex items-center justify-center text-on-surface hover:text-accent border border-outline-variant"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <InteractiveWarpCanvas intensity={warpIntensity} />

            <div className="flex flex-wrap items-center justify-between gap-gutter-md border-t border-outline-variant pt-gutter-md">
              <label className="flex items-center gap-gutter-md font-label text-label-sm uppercase text-on-surface-variant">
                <span>DISPLACEMENT FACTOR</span>
                <input
                  type="range"
                  min={0.1}
                  max={1.2}
                  step={0.05}
                  value={warpIntensity}
                  onChange={(e) => setWarpIntensity(parseFloat(e.target.value))}
                  className="accent-[#CCFF00]"
                />
                <span className="text-accent tabular-nums">{warpIntensity.toFixed(2)}</span>
              </label>
              <span className="font-label text-label-sm uppercase text-on-surface-variant">
                MOVE POINTER ACROSS FIELD
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function InteractiveWarpCanvas({ intensity }: { intensity: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let pointer = { x: canvas.width / 2, y: canvas.height / 2, active: false };
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * canvas.width;
      pointer.y = ((e.clientY - rect.top) / rect.height) * canvas.height;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);

    let raf = 0;
    let time = 0;
    const render = () => {
      raf = requestAnimationFrame(render);
      time += 0.025;
      ctx.fillStyle = '#0E0E11';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const cols = 28;
      const rows = 14;
      const dx = canvas.width / (cols + 1);
      const dy = canvas.height / (rows + 1);

      for (let r = 1; r <= rows; r++) {
        for (let c = 1; c <= cols; c++) {
          const bx = c * dx;
          const by = r * dy;
          const distX = bx - pointer.x;
          const distY = by - pointer.y;
          const dist = Math.hypot(distX, distY) || 1;
          const falloff = pointer.active ? Math.max(0, 1 - dist / 240) : Math.sin(time + c * 0.25) * 0.18;
          const ox = pointer.active
            ? (distX / dist) * falloff * 38 * intensity
            : Math.cos(time + r * 0.3) * 8 * intensity;
          const oy = pointer.active
            ? (distY / dist) * falloff * 38 * intensity
            : Math.sin(time + c * 0.3) * 8 * intensity;

          ctx.fillStyle = falloff > 0.25 ? '#CCFF00' : '#71717A';
          const radius = 1.6 + Math.abs(falloff) * 3.2;
          ctx.beginPath();
          ctx.arc(bx + ox, by + oy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      width={840}
      height={420}
      className="w-full aspect-[2/1] bg-surface-dim border border-outline-variant cursor-crosshair"
    />
  );
}
