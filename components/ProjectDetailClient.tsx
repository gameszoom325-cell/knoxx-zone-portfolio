'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, ExternalLink } from 'lucide-react';
import { ProjectEntry } from '@/data/projects';

gsap.registerPlugin(ScrollTrigger);

interface ProjectDetailClientProps {
  project: ProjectEntry;
  previous: ProjectEntry;
  next: ProjectEntry;
}

export function ProjectDetailClient({
  project,
  previous,
  next,
}: ProjectDetailClientProps) {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.detail-parallax').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -4, scale: 1.04 },
          {
            yPercent: 4,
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
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug]);

  const allDownloads = [
    ...(project.windowsDownloadUrl ?? []),
    ...(project.androidDownloadUrl ?? []),
    ...(project.otherDownloadUrls ?? []),
  ];
  const primaryDownload = allDownloads[0];
  const secondaryDownloads = allDownloads.slice(1);

  return (
    <main
      ref={pageRef}
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl md:gap-section flex-1"
    >
      {/* Case Study Hero (Stitch 05_project_detail) */}
      <section className="flex flex-col gap-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
          <span className="font-label text-label-md uppercase text-accent">
            {`${project.num} // ${project.category} — ${project.projectStatus}`}
          </span>
          <span className="font-label text-label-md uppercase text-on-surface-variant tabular-nums">
            {project.creationDate}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-end">
          <div className="md:col-span-7">
            <h1 className="font-display text-display-md-mobile md:text-display-md uppercase text-on-surface">
              {project.name}
            </h1>
          </div>
          <div className="md:col-span-5">
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {project.description}
            </p>
          </div>
        </div>

        {/* Full-Width Borderless Cover Showcase */}
        <div className="w-full aspect-video bg-surface-dim overflow-hidden">
          <img
            src={project.coverImage}
            alt={`${project.name} primary preview`}
            className="motion-cover-reveal w-full h-full object-cover object-top"
          />
        </div>

        {/* Clean Verified Action Strip */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-lg border-y border-outline-variant py-gutter-lg">
          <div className="flex flex-wrap items-center gap-gutter-lg md:gap-gutter-xl">
            {primaryDownload ? (
              <a
                href={primaryDownload.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              >
                <span>
                  {primaryDownload.label}
                  {primaryDownload.size ? ` (${primaryDownload.size})` : ''}
                </span>
                <Download className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : project.liveWebsiteUrl ? (
              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-3 rounded-full bg-accent text-on-accent font-label text-label-lg uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              >
                <span>Visit Website</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : null}

            {primaryDownload && project.liveWebsiteUrl && (
              <a
                href={project.liveWebsiteUrl}
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors"
              >
                Visit Website ↗
              </a>
            )}

            {secondaryDownloads.map((dl) => (
              <a
                key={dl.url}
                href={dl.url}
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors"
              >
                {dl.label}
                {dl.size ? ` (${dl.size})` : ''} ↓
              </a>
            ))}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-label text-label-md uppercase text-on-surface hover:text-accent transition-colors"
              >
                {project.isPrivateRepo
                  ? 'GitHub Repository (Private) ↗'
                  : 'GitHub Repository ↗'}
              </a>
            )}
          </div>

          <span className="font-label text-label-sm uppercase text-on-surface-variant">
            {project.platformsSummary}
          </span>
        </div>
      </section>

      {/* Editorial Case Study Content (4 / 8 Split) */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-4 flex flex-col gap-gutter-xl">
          <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">
              TECHNOLOGY STACK
            </span>
            <p className="font-body text-body-md text-on-surface">
              {project.technologies.join(' · ')}
            </p>
          </div>

          <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">
              THE PROBLEM
            </span>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              {project.problemStatement}
            </p>
          </div>

          <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">
              MAIN FEATURES
            </span>
            <ul className="flex flex-col gap-gutter-xs text-body-md text-on-surface-variant">
              {project.features.map((feat) => (
                <li key={feat}>• {feat}</li>
              ))}
            </ul>
          </div>

          {allDownloads.length > 0 && (
            <div className="border-t border-outline-variant pt-gutter-md flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md uppercase text-accent">
                RELEASE DOWNLOADS
              </span>
              <ul className="flex flex-col gap-gutter-sm">
                {allDownloads.map((dl) => (
                  <li key={dl.url}>
                    <a
                      href={dl.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-baseline justify-between gap-2 font-body text-body-sm text-on-surface hover:text-accent transition-colors border-b border-outline-variant pb-1.5"
                    >
                      <span>
                        {dl.platform} · {dl.label}
                      </span>
                      <span className="font-label text-label-sm text-accent shrink-0">
                        {dl.version} {dl.size ? `· ${dl.size}` : ''}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="md:col-span-8 flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-accent">
              ABOUT THE PROJECT
            </span>
            <h2 className="font-headline text-headline-md text-on-surface">
              Architecture &amp; Verified Capabilities
            </h2>
            <p className="font-body text-body-md md:text-body-lg text-on-surface-variant text-pretty">
              {project.longDescription}
            </p>
          </div>

          {/* Real Screenshots & Verified Visuals */}
          <div className="flex flex-col gap-gutter-xl">
            {project.galleryImages.map((media, idx) => (
              <figure key={`${media.src}-${idx}`} className="flex flex-col gap-gutter-xs">
                <div className="bg-surface-dim overflow-hidden aspect-[16/10]">
                  <img
                    src={media.src}
                    alt={media.caption}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    className="detail-parallax w-full h-full object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between pt-1 border-t border-outline-variant">
                  <span className="font-body text-body-sm text-on-surface-variant">
                    {media.caption}
                  </span>
                  <span className="font-label text-label-sm uppercase text-accent shrink-0">
                    {media.kind === 'mockup'
                      ? 'PRESENTATION MOCKUP'
                      : media.kind === 'asset'
                        ? 'REPO ASSET'
                        : 'SCREENSHOT'}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Previous / Next Pagination (Stitch 05_project_detail) */}
      <nav
        aria-label="Project Pagination"
        className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-lg border-t border-outline-variant pt-gutter-xl"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="sm:col-span-6 flex flex-col gap-gutter-xs group"
        >
          <span className="font-label text-label-md uppercase text-on-surface-variant group-hover:text-accent transition-colors">
            ← PREVIOUS PROJECT
          </span>
          <span className="font-headline text-headline-md text-on-surface group-hover:text-accent group-hover:-translate-x-1 transition-transform duration-state-change">
            {`${previous.num} // ${previous.name}`}
          </span>
        </Link>

        <Link
          href={`/projects/${next.slug}`}
          className="sm:col-span-6 flex flex-col sm:items-end gap-gutter-xs group"
        >
          <span className="font-label text-label-md uppercase text-accent">
            NEXT PROJECT →
          </span>
          <span className="font-headline text-headline-md text-on-surface group-hover:text-accent group-hover:translate-x-1 transition-transform duration-state-change">
            {`${next.num} // ${next.name}`}
          </span>
        </Link>
      </nav>
    </main>
  );
}
