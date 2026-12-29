import type { Metadata } from 'next'
import { copy, type Locale, projectPath, siteConfig } from './portfolio'
import { additionalProjects, type Project, projects } from './projects'

const localizedPageUrl = (locale: Locale, slug?: string) =>
  `${siteConfig.url}${slug ? projectPath(locale, slug) : `/${locale}`}`

export const languageAlternates = (slug?: string) => ({
  'fr-CH': localizedPageUrl('fr', slug),
  en: localizedPageUrl('en', slug),
  'x-default': localizedPageUrl('fr', slug),
})

export const pageMetadata = (locale: Locale, project?: Project): Metadata => {
  const title = project
    ? `${project.name} — Noé Henchoz`
    : siteConfig.title[locale]
  const description = project
    ? project.text[locale].summary
    : siteConfig.description[locale]
  const url = localizedPageUrl(locale, project?.slug)
  const image = project?.cover
    ? { url: project.cover, alt: project.text[locale].coverCaption }
    : { url: `/og/${locale}`, width: 1200, height: 630, alt: title }
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(project?.slug),
    },
    openGraph: {
      type: 'website',
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: locale === 'fr' ? 'fr_CH' : 'en_GB',
      alternateLocale: locale === 'fr' ? 'en_GB' : 'fr_CH',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  }
}

/** ISO dates sort alphabetically. */
export const lastUpdated = projects
  .map(project => project.updated)
  .sort()
  .at(-1)

const personId = `${siteConfig.url}/#person`

const createPerson = (locale: Locale) => ({
  '@type': 'Person',
  '@id': personId,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description[locale],
  jobTitle:
    locale === 'fr'
      ? 'Étudiant en informatique et développeur web'
      : 'Computer science student and web developer',
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'Haute école d’ingénierie et d’architecture de Fribourg',
    alternateName: 'HEIA-FR',
    url: 'https://www.heia-fr.ch/',
  },
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'École des Métiers de Fribourg',
    alternateName: 'EMF',
  },
  sameAs: [siteConfig.github, siteConfig.linkedin],
  image: `${siteConfig.url}/img/noe-henchoz.jpeg`,
  knowsAbout: copy[locale].skills.groups.flatMap(group => group.skills),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bulle',
    addressRegion: 'Fribourg',
    addressCountry: 'CH',
  },
})

export const createPortfolioJsonLd = (locale: Locale) => ({
  '@context': 'https://schema.org',
  '@graph': [
    createPerson(locale),
    {
      '@type': 'ProfilePage',
      '@id': `${siteConfig.url}/${locale}#profile`,
      url: `${siteConfig.url}/${locale}`,
      name: siteConfig.title[locale],
      description: siteConfig.description[locale],
      inLanguage: locale,
      dateModified: lastUpdated,
      mainEntity: { '@id': personId },
    },
    {
      '@type': 'ItemList',
      name:
        locale === 'fr' ? 'Projets de Noé Henchoz' : 'Projects by Noé Henchoz',
      numberOfItems: projects.length + additionalProjects.length,
      itemListElement: [
        ...projects.map(project => ({
          name: project.name,
          url: `${siteConfig.url}${projectPath(locale, project.slug)}`,
          description: project.text[locale].summary,
        })),
        ...additionalProjects.map(project => ({
          name: project.name,
          url: project.href,
          description: project.type[locale],
        })),
      ].map((project, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'CreativeWork', ...project },
      })),
    },
  ],
})

export const createProjectJsonLd = (project: Project, locale: Locale) => {
  const url = `${siteConfig.url}${projectPath(locale, project.slug)}`
  const person = { '@id': personId }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      createPerson(locale),
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: `${project.name} — ${project.text[locale].category}`,
        description: project.text[locale].summary,
        url,
        inLanguage: locale,
        dateModified: project.updated,
        author: person,
        ...(project.cover
          ? { image: `${siteConfig.url}${project.cover}` }
          : {}),
        about: {
          '@type': 'CreativeWork',
          name: project.name,
          url: project.website ?? project.github,
          keywords: project.tags.join(', '),
          // NetViewer already existed: he contributed to it.
          [project.kind === 'internal' ? 'contributor' : 'creator']: person,
        },
      },
    ],
  }
}
