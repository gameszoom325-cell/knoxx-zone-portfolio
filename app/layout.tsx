import type { Metadata } from 'next';
import { Space_Grotesk, Space_Mono, Geist } from 'next/font/google';
import '@/styles/globals.css';
import { SmoothScrollProvider } from '@/components/SmoothScrollProvider';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'KNOXX ZONE® — Projects, Software & Digital Creations',
  description:
    'Independent personal portfolio by Ayush Singh (KNOXX ZONE®) showcasing verified applications, websites, desktop & mobile software, AI pipelines, and experiments.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geist.variable} ${spaceMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased selection:bg-accent selection:text-on-accent min-h-screen flex flex-col">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
