import Link from 'next/link';
import { Header } from '@/components/Header';
import { FooterSection } from '@/sections/FooterSection';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header rightLabel="← BACK TO HOME" rightHref="/" />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-gutter-lg md:px-page-margin py-section flex flex-col justify-center gap-gutter-lg">
        <span className="font-label text-label-md uppercase text-accent">
          404 // ROUTE NOT INDEXED
        </span>
        <h1 className="font-display text-display-lg-mobile md:text-display-lg uppercase text-on-surface">
          ENTRY NOT <span className="text-accent">(FOUND)</span>.
        </h1>
        <p className="font-body text-body-lg text-on-surface-variant max-w-prose">
          The requested project or route does not exist in this archive.
        </p>
        <div>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-full bg-accent text-on-accent font-label text-label-lg uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
          >
            Return to KNOXX ZONE®
          </Link>
        </div>
      </main>
      <FooterSection />
    </div>
  );
}
