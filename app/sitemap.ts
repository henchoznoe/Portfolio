import type { MetadataRoute } from 'next'
import { locales, projectPath, siteConfig } from '@/lib/config/portfolio'
import { projects } from '@/lib/config/projects'
import { languageAlternates, lastUpdated } from '@/lib/config/seo'

const sitemap = (): MetadataRoute.Sitemap =>
  locales.flatMap(locale => [
    {
      url: `${siteConfig.url}/${locale}`,
      lastModified: lastUpdated,
      changeFrequency: 'monthly' as const,
      priority: 1,
      alternates: { languages: languageAlternates() },
    },
    ...projects.map(project => ({
      url: `${siteConfig.url}${projectPath(locale, project.slug)}`,
      lastModified: project.updated,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
      alternates: { languages: languageAlternates(project.slug) },
    })),
  ])
export default sitemap
