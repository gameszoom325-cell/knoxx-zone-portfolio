'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThreeArtifactStage } from '@/components/ThreeArtifactStage';
import { CREATOR_PROFILE } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-line-inner',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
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
      card.style.transform = `rotateY(${(x * 8).toFixed(2)}deg) rotateX(${(-y * 8).toFixed(
        2
      )}deg) scale(1.01)`;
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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CREATOR_PROFILE.email);
    } catch {
      // ignore clipboard restrictions
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section border-b border-outline-variant"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
        {/* Left 7 Columns: Bold Masked Headline & Direct Email */}
        <div className="md:col-span-7 flex flex-col items-start gap-gutter-xl">
          <span className="font-label text-label-md uppercase text-accent">
            06 // DIRECT CONTACT
          </span>
          <h2 className="font-display text-display-md-mobile sm:text-display-lg md:text-display-xl uppercase text-on-surface text-balance">
            <span className="block overflow-hidden">
              <span className="contact-line-inner inline-block">HAVE SOMETHING</span>
            </span>
            <span className="block overflow-hidden">
              <span className="contact-line-inner inline-block">
                IN <span className="text-accent">(MIND)</span>?
              </span>
            </span>
          </h2>
          <p className="font-body text-body-md md:text-body-lg text-on-surface-variant max-w-prose text-pretty">
            For collaborations, technical experiments, software engineering opportunities, or feedback on any repository—reach out directly.
          </p>

          {/* Distinctive Oversized Email Interaction */}
          <div className="flex flex-col gap-gutter-xs pt-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              <button
                id="contact-email-copy"
                type="button"
                onClick={handleCopyEmail}
                className="font-display text-headline-sm md:text-headline-lg text-accent border-b border-accent pb-2 hover:text-on-surface hover:border-on-surface transition-colors duration-state-change inline-flex items-center gap-3 group text-left"
              >
                <span>{CREATOR_PROFILE.email}</span>
                <span className="inline-block transition-transform duration-state-change group-hover:translate-x-2">
                  →
                </span>
              </button>
              <a
                href={`mailto:${CREATOR_PROFILE.email}`}
                className="font-label text-label-md uppercase text-on-surface-variant hover:text-accent transition-colors"
              >
                OPEN MAIL ↗
              </a>
            </div>
            <span
              id="contact-copy-status"
              aria-live="polite"
              className={`font-label text-label-sm uppercase transition-colors ${
                copied ? 'text-accent' : 'text-on-surface-variant'
              }`}
            >
              {copied ? 'COPIED TO CLIPBOARD ✓' : 'CLICK EMAIL TO COPY OR OPEN MAIL CLIENT'}
            </span>
          </div>

          <div className="w-full border-t border-outline-variant pt-gutter-lg flex flex-wrap items-center gap-gutter-xl">
            <a
              href={CREATOR_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-sweep font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
            >
              GITHUB ↗
            </a>
            <a
              href={CREATOR_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="link-sweep font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors duration-state-change"
            >
              LINKEDIN ↗
            </a>
          </div>
        </div>

        {/* Right 5 Columns: Borderless Experimental Visual */}
        <div
          id="contact-artifact-stage"
          ref={stageRef}
          className="md:col-span-5"
          style={{ perspective: '1100px' }}
        >
          <div
            id="contact-artifact"
            ref={cardRef}
            className="aspect-square w-full overflow-hidden bg-surface-dim"
            style={{
              transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
              transformStyle: 'preserve-3d',
            }}
          >
            <ThreeArtifactStage
              variant="contact"
              fallbackImage="/stitch/hero-3d-fallback.svg"
              alt="KNOXX ZONE experimental 3D signal artifact"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
