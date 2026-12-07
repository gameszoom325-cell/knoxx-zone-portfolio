'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ExternalLink, Download } from 'lucide-react';
import { PROJECT_CATEGORIES, ProjectCategory } from '@/data/projects';
import { filterProjects, getAllProjects, getPrimaryDownload } from '@/lib/projects';

function getGridSpanClass(index: number) {
  const slot = index % 5;
  switch (slot) {
    case 0:
      return {
        col: 'md:col-span-7',
        aspect: 'aspect-video',
        offset: '',
      };
    case 1:
      return {
        col: 'md:col-span-5',
        aspect: 'aspect-[4/3]',
        offset: 'md:pt-gutter-xl',
      };
    case 2:
      return {
        col: 'md:col-span-3',
        aspect: 'aspect-[3/4]',
        offset: 'md:pt-gutter-lg',
      };
    case 3:
      return {
        col: 'md:col-span-5',
        aspect: 'aspect-[4/3]',
        offset: '',
      };
    default:
      return {
        col: 'md:col-span-4',
        aspect: 'aspect-video',
        offset: 'md:pt-gutter-xl',
      };
  }
}

export function AllProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const allProjects = getAllProjects();
  const visibleProjects = filterProjects(selectedCategory);

  return (
    <section
      id="all-projects"
      className="w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section flex flex-col gap-gutter-xl border-b border-outline-variant"
    >
      {/* Gallery Header & Minimal Text Filter Navigation (Stitch 04_all_projects) */}
      <div className="flex flex-col gap-gutter-lg border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md uppercase text-accent">
              03 // COMPLETE INDEX
            </span>
            <h2 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
              ALL <span className="text-accent">(PROJECTS)</span>
            </h2>
          </div>
          <span
            id="projects-visible-count"
            aria-live="polite"
            className="font-label text-label-md uppercase text-on-surface-variant tabular-nums"
          >
            {String(visibleProjects.length).padStart(2, '0')} /{' '}
            {String(allProjects.length).padStart(2, '0')} VISIBLE
          </span>
        </div>

        {/* Minimal Text-Only Category Filter Bar (Desktop wraps cleanly, Mobile scrolls horizontally) */}
        <div
          id="filter-bar"
          role="group"
          aria-label="Filter projects by category"
          className="flex md:flex-wrap items-center gap-gutter-lg md:gap-gutter-xl pt-gutter-sm overflow-x-auto pb-gutter-xs"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All' ? allProjects.length : filterProjects(category).length;
            return (
              <button
                key={category}
                type="button"
                data-filter={category}
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 min-h-9 font-label text-label-sm md:text-label-md uppercase pb-1 transition-colors duration-state-change ${
                  active
                    ? 'text-accent border-b border-accent'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {category === 'All' ? `All (${count})` : category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Asymmetric Variable-Proportion Grid */}
      {visibleProjects.length > 0 ? (
        <>
          <div id="project-grid" className="hidden md:grid grid-cols-12 gap-gutter-xl items-start">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, index) => {
                const { col, aspect, offset } = getGridSpanClass(index);
                const primaryDownload = getPrimaryDownload(project);
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.04, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    data-category={project.category}
                    className={`project-item ${col} ${offset} group flex flex-col gap-gutter-md`}
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className={`${aspect} w-full overflow-hidden bg-surface-dim block`}
                    >
                      <img
                        src={project.thumbnail}
                        alt={`${project.name} preview`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-media-hover ease-media-hover group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-col gap-gutter-xs border-t border-outline-variant pt-gutter-sm">
                      <div className="flex items-baseline justify-between gap-gutter-md">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="font-headline text-headline-sm text-on-surface group-hover:text-accent transition-colors duration-state-change"
                        >
                          {project.num} — {project.name}
                        </Link>
                        <span className="font-label text-label-sm uppercase text-on-surface-variant shrink-0">
                          {project.category}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-1">
                        <span className="font-label text-label-sm uppercase text-accent">
                          {project.projectStatus}
                        </span>
                        <div className="flex items-center gap-gutter-md">
                          {project.liveWebsiteUrl && (
                            <a
                              href={project.liveWebsiteUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-on-surface-variant hover:text-accent transition-colors"
                            >
                              <span>Live</span>
                              <ExternalLink className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                          {primaryDownload && (
                            <a
                              href={primaryDownload.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-on-surface-variant hover:text-accent transition-colors"
                            >
                              <span>{primaryDownload.fileType.toUpperCase()}</span>
                              <Download className="w-3 h-3" aria-hidden="true" />
                            </a>
                          )}
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="font-label text-label-sm uppercase text-on-surface-variant hover:text-accent transition-colors"
                            >
                              {project.isPrivateRepo ? 'Repo (Private) ↗' : 'GitHub ↗'}
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </div>

          {/* Mobile Compact Touch List (matches Stitch 10_mobile_website) */}
          <div id="mobile-project-list" className="flex flex-col md:hidden">
            {visibleProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.slug}`}
                className="mob-project-item py-gutter-md border-b border-outline-variant flex items-center justify-between gap-gutter-md active:text-accent active:scale-[0.99] transition-transform duration-state-change"
              >
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm uppercase text-accent">
                    {project.num} // {project.category}
                  </span>
                  <span className="font-headline text-headline-sm text-on-surface truncate">
                    {project.name}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant line-clamp-1">
                    {project.description}
                  </span>
                </div>
                <ArrowRight className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </>
      ) : (
        /* Minimal Empty Filter State Line (Stitch 04_all_projects) */
        <div
          id="empty-filter-state"
          className="border-t border-outline-variant pt-gutter-lg pb-gutter-xl flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md"
        >
          <span className="font-body text-body-sm text-on-surface-variant">
            Filter state: No entries in &ldquo;{selectedCategory}&rdquo; yet.
          </span>
          <button
            id="reset-filter-btn"
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="self-start sm:self-auto font-label text-label-md uppercase text-accent hover:text-on-surface transition-colors"
          >
            Reset Filter ×
          </button>
        </div>
      )}
    </section>
  );
}
