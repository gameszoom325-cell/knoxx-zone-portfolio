'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { getFeaturedProjects } from '@/lib/projects';

gsap.registerPlugin(ScrollTrigger);

export function FeaturedProjectsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const featured = getFeaturedProjects();
  const lead = featured[0];
  const second = featured[1];
  const diptychLeft = featured[2];
  const diptychRight = featured[3];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.feat-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0 0 0)', y: 24, opacity: 0 },
          {
            clipPath: 'inset(0% 0 0 0)',
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.feat-parallax-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -3, scale: 1.04 },
          {
            yPercent: 3,
            scale: 1.04,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="featured-projects"
      ref={containerRef}
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-xl md:gap-section border-b border-outline-variant"
    >
      {/* Editorial Section Intro */}
      <div className="feat-reveal grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-end border-b border-outline-variant pb-gutter-xl">
        <div className="md:col-span-8 flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md uppercase text-accent">
            02 // SELECTED SHOWCASE
          </span>
          <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
            FEATURED <span className="text-accent">(WORKS)</span>
          </h2>
        </div>
        <div className="md:col-span-4 flex flex-col items-start md:items-end gap-gutter-sm">
          <p className="font-body text-body-md text-on-surface-variant md:text-right text-pretty">
            Flagship software, web platforms, and cross-platform builds—verified from source repositories and live deployments.
          </p>
          <a
            href="#all-projects"
            className="font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors duration-state-change"
          >
            VIEW ALL 10 →
          </a>
        </div>
      </div>

      {/* LAYOUT 01: Full-Bleed Left 8/4 Editorial Spread (ClearOfficeViewer) */}
      {lead && (
        <article className="feat-reveal grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-center border-b border-outline-variant pb-gutter-xl md:pb-section group">
          <Link
            href={`/projects/${lead.slug}`}
            className="md:col-span-8 overflow-hidden bg-surface-dim aspect-video block"
          >
            <img
              src={lead.coverImage}
              alt={`${lead.name} interface screenshot`}
              className="feat-parallax-img w-full h-full object-cover transition-transform duration-media-hover ease-media-hover group-hover:scale-105"
            />
          </Link>
          <div className="md:col-span-4 flex flex-col items-start gap-gutter-md md:gap-gutter-lg min-w-0">
            <span className="font-label text-label-md uppercase text-accent tabular-nums">
              {lead.num} — {lead.category}
            </span>
            <h3 className="font-headline text-headline-md md:text-headline-lg text-on-surface group-hover:text-accent transition-colors duration-state-change">
              <Link href={`/projects/${lead.slug}`}>{lead.name}</Link>
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {lead.description}
            </p>
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {lead.platformsSummary} — {lead.projectStatus}
            </span>
            <Link
              href={`/projects/${lead.slug}`}
              className="font-label text-label-lg uppercase text-on-surface border-b border-accent pb-1 hover:text-accent transition-colors duration-state-change"
            >
              → Explore Project
            </Link>
          </div>
        </article>
      )}

      {/* LAYOUT 02: Offset 5/7 Editorial Spread with Tight Typographic Pairing */}
      {second && (
        <article className="feat-reveal grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-end border-b border-outline-variant pb-gutter-xl md:pb-section group">
          <div className="order-2 md:order-1 md:col-span-5 flex flex-col items-start gap-gutter-md md:gap-gutter-lg md:pr-gutter-lg min-w-0">
            <span className="font-label text-label-md uppercase text-accent tabular-nums">
              {second.num} — {second.category}
            </span>
            <h3 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface group-hover:text-accent transition-colors duration-state-change">
              <Link href={`/projects/${second.slug}`}>{second.name}</Link>
            </h3>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {second.description}
            </p>
            <span className="font-label text-label-sm uppercase text-on-surface-variant">
              {second.technologies.slice(0, 3).join(' · ')} — {second.projectStatus}
            </span>
            <Link
              href={`/projects/${second.slug}`}
              className="font-label text-label-lg uppercase text-on-surface border-b border-accent pb-1 hover:text-accent transition-colors duration-state-change"
            >
              → Explore Project
            </Link>
          </div>
          <Link
            href={`/projects/${second.slug}`}
            className="order-1 md:order-2 md:col-span-7 overflow-hidden bg-surface-dim aspect-[4/3] block"
          >
            <img
              src={second.coverImage}
              alt={`${second.name} live screenshot`}
              className="feat-parallax-img w-full h-full object-cover object-top transition-transform duration-media-hover ease-media-hover group-hover:scale-105"
            />
          </Link>
        </article>
      )}

      {/* LAYOUT 03: Borderless Asymmetric Diptych (3:4 Portrait + Offset 16:9 Landscape) */}
      {(diptychLeft || diptychRight) && (
        <div className="feat-reveal grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          {diptychLeft && (
            <article className="md:col-span-5 flex flex-col gap-gutter-md group">
              <Link
                href={`/projects/${diptychLeft.slug}`}
                className="aspect-[4/3] md:aspect-[3/4] w-full overflow-hidden bg-surface-dim block"
              >
                <img
                  src={diptychLeft.coverImage}
                  alt={`${diptychLeft.name} architecture preview`}
                  className="feat-parallax-img w-full h-full object-cover transition-transform duration-media-hover ease-media-hover group-hover:scale-105"
                />
              </Link>
              <div className="flex items-baseline justify-between pt-gutter-xs border-t border-outline-variant">
                <span className="font-label text-label-md uppercase text-accent tabular-nums">
                  {diptychLeft.num} — {diptychLeft.category}
                </span>
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {diptychLeft.projectStatus}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-on-surface group-hover:text-accent transition-colors">
                <Link href={`/projects/${diptychLeft.slug}`}>{diptychLeft.name}</Link>
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {diptychLeft.description}
              </p>
              <Link
                href={`/projects/${diptychLeft.slug}`}
                className="font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors"
              >
                → Explore Project
              </Link>
            </article>
          )}

          {diptychRight && (
            <article className="md:col-span-7 flex flex-col gap-gutter-md group">
              <Link
                href={`/projects/${diptychRight.slug}`}
                className="aspect-video w-full overflow-hidden bg-surface-dim block"
              >
                <img
                  src={diptychRight.coverImage}
                  alt={`${diptychRight.name} interface screenshot`}
                  className="feat-parallax-img w-full h-full object-cover object-top transition-transform duration-media-hover ease-media-hover group-hover:scale-105"
                />
              </Link>
              <div className="flex items-baseline justify-between pt-gutter-xs border-t border-outline-variant">
                <span className="font-label text-label-md uppercase text-accent tabular-nums">
                  {diptychRight.num} — {diptychRight.category}
                </span>
                <span className="font-label text-label-sm uppercase text-on-surface-variant">
                  {diptychRight.projectStatus}
                </span>
              </div>
              <h3 className="font-headline text-headline-md text-on-surface group-hover:text-accent transition-colors">
                <Link href={`/projects/${diptychRight.slug}`}>{diptychRight.name}</Link>
              </h3>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {diptychRight.description}
              </p>
              <Link
                href={`/projects/${diptychRight.slug}`}
                className="font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors"
              >
                → Explore Project
              </Link>
            </article>
          )}
        </div>
      )}
    </section>
  );
}
