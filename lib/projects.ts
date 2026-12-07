import { PROJECTS, EXPERIMENTS, ProjectCategory, ProjectEntry, ExperimentEntry } from '@/data/projects';

export function getAllProjects(): ProjectEntry[] {
  return PROJECTS;
}

export function getFeaturedProjects(): ProjectEntry[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: ProjectEntry;
  next: ProjectEntry;
} {
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const previous = PROJECTS[(safeIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(safeIndex + 1) % PROJECTS.length];
  return { previous, next };
}

export function filterProjects(category: 'All' | ProjectCategory): ProjectEntry[] {
  if (category === 'All') return PROJECTS;
  return PROJECTS.filter(
    (p) => p.category === category || p.secondaryCategories?.includes(category)
  );
}

export function getAllExperiments(): ExperimentEntry[] {
  return EXPERIMENTS;
}

export function getPrimaryDownload(project: ProjectEntry) {
  return (
    project.windowsDownloadUrl?.[0] ??
    project.androidDownloadUrl?.[0] ??
    project.otherDownloadUrls?.[0] ??
    null
  );
}
