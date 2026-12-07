'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { CREATOR_PROFILE } from '@/data/projects';

interface HeaderProps {
  rightLabel?: string;
  rightHref?: string;
  activeSection?: 'projects' | 'experiments' | 'about' | 'contact';
}

export function Header({
  rightLabel,
  rightHref,
  activeSection = 'projects',
}: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState<string>(activeSection);

  useEffect(() => {
    setCurrentSection(activeSection);
  }, [activeSection]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ids = ['featured-projects', 'all-projects', 'experiments', 'about', 'contact'];
    const onScroll = () => {
      const scrollY = window.scrollY + 140;
      if (scrollY < 700) {
        setCurrentSection('projects');
        return;
      }
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          if (id === 'featured-projects' || id === 'all-projects') setCurrentSection('projects');
          else setCurrentSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const navClass = (key: string) =>
    `font-label text-label-md uppercase transition-colors duration-state-change ${
      currentSection === key
        ? 'text-on-surface border-b border-accent pb-1'
        : 'text-on-surface-variant hover:text-accent'
    }`;

  return (
    <>
      <header className="w-full border-b border-outline-variant bg-surface-dim/95 backdrop-blur-sm sticky top-0 z-30">
        {/* Desktop Header (matches Stitch 02-09) */}
        <div className="hidden md:flex max-w-[1440px] mx-auto px-page-margin h-20 items-center justify-between">
          <Link
            href="/#hero"
            className="font-display text-headline-sm tracking-tight text-on-surface font-bold hover:text-accent transition-colors duration-state-change"
          >
            {CREATOR_PROFILE.brand}
          </Link>

          <nav aria-label="Primary Navigation" className="flex items-center gap-gutter-xl">
            <Link href="/#all-projects" className={navClass('projects')}>
              Projects
            </Link>
            <Link href="/#experiments" className={navClass('experiments')}>
              Experiments
            </Link>
            <Link href="/#about" className={navClass('about')}>
              About
            </Link>
            <Link href="/#contact" className={navClass('contact')}>
              Contact
            </Link>
          </nav>

          {rightHref ? (
            <Link
              href={rightHref}
              className="font-label text-label-md uppercase text-on-surface-variant hover:text-accent transition-colors duration-state-change tabular-nums"
            >
              {rightLabel ?? '← BACK TO INDEX'}
            </Link>
          ) : (
            <span className="font-label text-label-md uppercase text-on-surface-variant tabular-nums">
              {rightLabel ?? 'ARCHIVE — 10'}
            </span>
          )}
        </div>

        {/* Mobile Header (matches Stitch 10_mobile_website) */}
        <div className="flex md:hidden px-gutter-lg h-16 items-center justify-between">
          <Link
            href={rightHref || '/#hero'}
            className="font-display text-headline-sm font-bold text-on-surface"
          >
            {rightHref ? '← KNOXX ZONE®' : CREATOR_PROFILE.brand}
          </Link>
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Open menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center justify-center w-11 h-11 text-on-surface active:text-accent active:scale-95 transition-transform duration-state-change"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Full-Screen Mobile Navigation Drawer (matches Stitch 10_mobile_website) */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-surface-dim px-gutter-lg py-gutter-lg flex flex-col justify-between md:hidden animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-md">
            <span className="font-display text-headline-sm font-bold text-on-surface">
              {CREATOR_PROFILE.brand}
            </span>
            <button
              id="mobile-menu-close"
              type="button"
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
              className="inline-flex items-center justify-center w-11 h-11 text-accent active:scale-95 transition-transform duration-state-change"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-gutter-lg py-gutter-xl">
            <Link
              href="/#featured-projects"
              onClick={() => setDrawerOpen(false)}
              className="font-display text-display-md-mobile uppercase text-on-surface active:text-accent"
            >
              01 // Featured
            </Link>
            <Link
              href="/#all-projects"
              onClick={() => setDrawerOpen(false)}
              className="font-display text-display-md-mobile uppercase text-on-surface active:text-accent"
            >
              02 // Projects
            </Link>
            <Link
              href="/#experiments"
              onClick={() => setDrawerOpen(false)}
              className="font-display text-display-md-mobile uppercase text-on-surface active:text-accent"
            >
              03 // Lab &amp; About
            </Link>
            <Link
              href="/#contact"
              onClick={() => setDrawerOpen(false)}
              className="font-display text-display-md-mobile uppercase text-accent"
            >
              04 // Contact
            </Link>
          </nav>

          <div className="border-t border-outline-variant pt-gutter-md flex items-center justify-between text-on-surface-variant">
            <span className="font-label text-label-sm uppercase">INDEPENDENT STUDIO</span>
            <span className="font-label text-label-sm uppercase text-accent">2026</span>
          </div>
        </div>
      )}
    </>
  );
}
