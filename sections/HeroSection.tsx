'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';
import { ThreeArtifactStage } from '@/components/ThreeArtifactStage';
import { CREATOR_PROFILE } from '@/data/projects';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
        }
      );
    }, sectionRef);

    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return () => ctx.revert();

    const onMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 6).toFixed(
        2
      )}deg) scale(1.02)`;
    };
    const onLeave = () => {
      card.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
    };

    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerleave', onLeave);

    return () => {
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerleave', onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl md:min-h-[calc(100vh-80px)] flex flex-col justify-between gap-gutter-xl border-b border-outline-variant"
    >
      {/* Monumental Full-Width Editorial Statement */}
      <div className="flex flex-col gap-gutter-lg pt-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <span className="hero-stagger font-label text-label-sm md:text-label-md uppercase text-accent">
            01 // INDEPENDENT DIGITAL STUDIO
          </span>
          <span className="hero-stagger font-label text-label-sm md:text-label-md uppercase text-on-surface-variant hidden sm:inline">
            APPS · SOFTWARE · AI · LAB
          </span>
        </div>

        <h1 className="hero-stagger font-display text-display-xl-mobile sm:text-display-lg md:text-display-xl uppercase text-on-surface text-balance max-w-5xl">
          NOT JUST IDEAS. THINGS MADE <span className="text-accent">(REAL)</span>.
        </h1>
      </div>

      {/* Asymmetrical Lower Split: Copy + CTA Left, Borderless 3D Visual Centerpiece Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-end">
        <div className="order-2 md:order-1 md:col-span-5 flex flex-col items-start gap-gutter-xl pb-0 md:pb-gutter-lg">
          <p className="hero-stagger font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            {CREATOR_PROFILE.tagline}
          </p>

          <div className="hero-stagger w-full md:w-auto flex flex-col sm:flex-row sm:items-center gap-gutter-lg md:gap-gutter-xl">
            <a
              href="#featured-projects"
              className="w-full sm:w-auto min-h-12 inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg uppercase tracking-widest hover:bg-primary hover:text-on-primary active:scale-[0.98] transition-all duration-state-change"
            >
              <span>Explore Projects</span>
              <ArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#experiments"
              className="font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
            >
              Enter Lab →
            </a>
          </div>

          <div className="hidden md:flex w-full border-t border-outline-variant pt-gutter-md items-center justify-between">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              SCROLL TO EXPLORE
            </span>
            <span className="font-label text-label-sm uppercase text-accent tabular-nums">
              ↓ 02 FEATURED
            </span>
          </div>
        </div>

        {/* Borderless 3D Visual Centerpiece (No Card Box) */}
        <div
          id="hero-3d-stage"
          ref={stageRef}
          className="order-1 md:order-2 md:col-span-7 relative"
          style={{ perspective: '1200px' }}
        >
          <div
            id="hero-3d-card"
            ref={cardRef}
            className="aspect-[4/3] md:aspect-[16/10] w-full overflow-hidden bg-surface-dim"
            style={{
              transition: 'transform 250ms cubic-bezier(0.2, 0, 0, 1)',
              willChange: 'transform',
            }}
          >
            <ThreeArtifactStage
              variant="hero"
              fallbackImage="/stitch/hero-3d-fallback.svg"
              alt="KNOXX ZONE experimental 3D sculptural artifact"
            />
          </div>
          <div className="flex items-center justify-between pt-gutter-sm">
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              FIG. 01 — INTERACTIVE 3D ARTIFACTS
            </span>
            <span className="font-label text-label-sm uppercase text-on-surface-variant tabular-nums">
              THREE.JS / WEBGL LAYER
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
