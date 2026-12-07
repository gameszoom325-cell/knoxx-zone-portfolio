'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp } from 'lucide-react';
import { CREATOR_PROFILE } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

export function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !footerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.footer-wordmark-inner',
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-wordmark-inner',
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <div ref={footerRef as React.RefObject<HTMLDivElement>} className="bg-surface-dim text-on-surface">
      {/* Upper Transition Strip from Contact into Footer (Stitch 09_footer) */}
      <section className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl md:pt-section pb-gutter-xl border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-accent">
            07 // END OF ARCHIVE
          </span>
          <p className="font-headline text-headline-md md:text-headline-lg text-on-surface">
            A space for ideas that turn into <span className="text-accent">(things)</span>.
          </p>
        </div>

        <button
          id="back-to-top-btn"
          type="button"
          onClick={scrollToTop}
          className="self-start sm:self-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-state-change group"
        >
          <ArrowUp
            className="w-4 h-4 transition-transform duration-state-change group-hover:-translate-y-1"
            aria-hidden="true"
          />
          <span>Back to Top</span>
        </button>
      </section>

      {/* Main Footer Directory */}
      <footer className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl md:gap-section">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <span className="font-display text-headline-md text-on-surface font-bold">
              {CREATOR_PROFILE.brand}
            </span>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
              Independent personal portfolio by {CREATOR_PROFILE.name} showcasing applications, websites, desktop &amp; mobile software, AI tooling, and technical experiments.
            </p>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">NAVIGATION</span>
            <Link
              href="/#hero"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              Home
            </Link>
            <Link
              href="/#all-projects"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              Projects
            </Link>
            <Link
              href="/#experiments"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              Experiments
            </Link>
            <Link
              href="/#about"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              Contact
            </Link>
          </div>

          <div className="md:col-span-2 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">PROFILES</span>
            <a
              href={CREATOR_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              GitHub ↗
            </a>
            <a
              href={CREATOR_PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="font-body text-body-md text-on-surface-variant hover:text-on-surface hover:translate-x-1.5 transition-transform duration-state-change"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">DIRECT</span>
            <a
              href={`mailto:${CREATOR_PROFILE.email}`}
              className="font-body text-body-md text-on-surface hover:text-accent transition-colors duration-state-change"
            >
              {CREATOR_PROFILE.email}
            </a>
            <a
              href="/?intro=1"
              className="font-label text-label-sm uppercase text-on-surface-variant hover:text-accent transition-colors duration-state-change pt-gutter-sm"
            >
              Replay Intro ↺
            </a>
          </div>
        </div>

        {/* Monumental Closing Wordmark */}
        <div className="border-t border-outline-variant pt-gutter-xl flex flex-col gap-gutter-lg">
          <div className="overflow-hidden">
            <span className="footer-wordmark-inner inline-block font-display text-display-xl-mobile sm:text-display-lg md:text-display-xl uppercase text-on-surface tracking-tight">
              KNOXX ZONE<span className="text-accent">®</span>
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm text-on-surface-variant">
            <span className="font-label text-label-sm uppercase">
              © 2026 {CREATOR_PROFILE.brand}. ALL RIGHTS RESERVED.
            </span>
            <span className="font-label text-label-sm uppercase">
              BUILT FOR IDEAS THAT TURN INTO THINGS
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
