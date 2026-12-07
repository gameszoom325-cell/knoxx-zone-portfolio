import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { FooterSection } from '@/sections/FooterSection';
import { ProjectDetailClient } from '@/components/ProjectDetailClient';
import { getAdjacentProjects, getAllProjects, getProjectBySlug } from '@/lib/projects';

export function generateStaticParams() {
  return getAllProjects().map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Not Found — KNOXX ZONE®' };
  }
  return {
    title: `${project.name} — KNOXX ZONE®`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Header
        activeSection="projects"
        rightLabel="← BACK TO INDEX"
        rightHref="/#all-projects"
      />
      <ProjectDetailClient project={project} previous={previous} next={next} />
      <FooterSection />
    </div>
  );
}
