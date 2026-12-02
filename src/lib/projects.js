// Project queries and helpers. Pages use these rather than
// getCollection('projects'), so the draft and ordering rules live in one place.
import { getCollection } from 'astro:content'
import { isoDate, projectUrl } from '@/lib/urls'

export const STATUS_LABELS = { active: 'Active', maintained: 'Maintained', archived: 'Archived' }

// Missing values sort last in both directions.
const byNumberAsc = (a, b) => (a ?? Infinity) - (b ?? Infinity)
const byDateDesc = (a, b) => (b?.getTime() ?? -Infinity) - (a?.getTime() ?? -Infinity)

/** Published projects (drafts excluded): featured first, then `order`, then newest `startDate`. */
export async function getPublishedProjects() {
  const projects = await getCollection('projects', ({ data }) => !data.draft)
  return projects.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      byNumberAsc(a.data.order, b.data.order) ||
      byDateDesc(a.data.startDate, b.data.startDate) ||
      a.data.title.localeCompare(b.data.title),
  )
}

/** Display form of a `tech` entry: "Django REST Framework" -> "django-rest-framework". */
export const techTag = (name) => name.trim().toLowerCase().replace(/\s+/g, '-')

/** Whether the project has a written case study, i.e. its own /projects/<slug>/ page. */
export const hasCaseStudy = (project) => Boolean(project.body?.trim())

/**
 * schema.org entity for a project: SoftwareSourceCode when it has a repository
 * (codeRepository only exists on that type), otherwise CreativeWork. `tech`
 * goes into keywords: it mixes languages with frameworks and tools, so it is
 * not a programmingLanguage. `url` is the case study, else the live site, else
 * the repository.
 */
export function projectSchema(project, site) {
  const { title, summary, tech, status, startDate, repoUrl, liveUrl } = project.data
  const caseStudy = hasCaseStudy(project) ? new URL(projectUrl(project), site).href : undefined
  return {
    '@type': repoUrl ? 'SoftwareSourceCode' : 'CreativeWork',
    name: title,
    description: summary,
    url: caseStudy ?? liveUrl ?? repoUrl,
    ...(repoUrl && { codeRepository: repoUrl }),
    ...(tech.length && { keywords: tech.join(', ') }),
    creativeWorkStatus: STATUS_LABELS[status],
    ...(startDate && { dateCreated: isoDate(startDate) }),
  }
}
