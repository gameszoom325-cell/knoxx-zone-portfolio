'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CREATOR_PROFILE } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-line-inner',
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

      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { y: -22, scale: 1.06 },
          {
            y: 22,
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: imgRef.current.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-xl md:gap-section border-b border-outline-variant"
    >
      {/* Monumental Statement (Stitch 07_about) */}
      <div className="flex flex-col gap-gutter-lg border-b border-outline-variant pb-gutter-xl">
        <span className="font-label text-label-md uppercase text-accent">
          05 // ABOUT {CREATOR_PROFILE.brand}
        </span>
        <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface text-balance max-w-5xl">
          <span className="block overflow-hidden">
            <span className="about-line-inner inline-block">BUILDING THINGS</span>
          </span>
          <span className="block overflow-hidden">
            <span className="about-line-inner inline-block">
              THAT LIVE ON <span className="text-accent">(SCREENS)</span>.
            </span>
          </span>
        </h2>
      </div>

      {/* Asymmetrical 5/7 Editorial Split */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-start">
        {/* Left 5 Columns: Borderless Monolith Portrait */}
        <div className="md:col-span-5 overflow-hidden bg-surface-dim aspect-[4/3] md:aspect-[3/4]">
          <img
            id="about-parallax-img"
            ref={imgRef}
            src="/projects/exp-monolith-ui.jpg"
            alt="Abstract architectural monolith visual"
            className="w-full h-full object-cover will-change-transform"
          />
        </div>

        {/* Right 7 Columns: Verified Personal & Technical Narrative */}
        <div className="md:col-span-7 flex flex-col gap-gutter-xl md:pl-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-accent">
              {CREATOR_PROFILE.name} · {CREATOR_PROFILE.role}
            </span>
            <p className="font-body text-body-md md:text-body-lg text-on-surface text-pretty max-w-prose">
              {CREATOR_PROFILE.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg border-t border-outline-variant pt-gutter-lg">
            <div className="sm:col-span-6 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-accent">WHAT I CREATE</span>
              <ul className="flex flex-col gap-gutter-xs text-body-md text-on-surface-variant">
                {CREATOR_PROFILE.whatICreate.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="sm:col-span-6 flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-accent">INTERESTS</span>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {CREATOR_PROFILE.interests}
              </p>
            </div>
          </div>

          <div className="border-t border-outline-variant pt-gutter-lg flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">APPROACH</span>
            <p className="font-body text-body-md text-on-surface-variant text-pretty max-w-prose">
              {CREATOR_PROFILE.philosophy}
            </p>
          </div>

          <div className="border-t border-outline-variant pt-gutter-lg flex flex-wrap items-center gap-gutter-xl">
            <a
              href={CREATOR_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link-sweep font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors duration-state-change"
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
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {CREATOR_PROFILE.location}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
