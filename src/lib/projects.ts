import { PROJECT_FILTERS, projects, type Project, type ProjectFilter } from '@/data/projects'

export { PROJECT_FILTERS, projects }
export type { Project, ProjectFilter }

export const featuredProjects = projects.filter((project) => project.featured)

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}

export function getProjectTechnologies(project: Project): string[] {
  return [...new Set(project.stackGroups.flatMap((group) => group.items))]
}

export function filterProjects(filter: string): Project[] {
  if (filter === 'Tous') return projects
  return projects.filter((project) => project.filterTags.includes(filter as ProjectFilter))
}

export function getAdjacentProjects(slug: string): { previous: Project | null; next: Project | null } {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) return { previous: null, next: null }

  return {
    previous: index > 0 ? (projects[index - 1] ?? null) : null,
    next: index < projects.length - 1 ? (projects[index + 1] ?? null) : null,
  }
}
