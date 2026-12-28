import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { JsonLd } from '@/components/seo/json-ld'
import {
  copy,
  type Locale,
  projectPath,
  siteConfig,
} from '@/lib/config/portfolio'
import { type Project, projects } from '@/lib/config/projects'
import { createProjectJsonLd } from '@/lib/config/seo'
import { container, textLink } from '@/lib/styles'
import { Footer } from './footer'
import { LiveAddress } from './live-address'
import { ProjectVisual } from './project-visual'

const visualSizes = '(max-width: 1280px) 94vw, 1184px'

interface ChapterProps {
  title: string
  children: ReactNode
}

const Chapter = ({ title, children }: Readonly<ChapterProps>) => (
  <section className="grid gap-4 border-t border-line py-10 md:grid-cols-[1fr_2fr] md:gap-12 md:py-12">
    <h2 className="text-xl font-medium tracking-[-0.01em]">{title}</h2>
    <div className="max-w-2xl md:text-lg md:leading-relaxed">{children}</div>
  </section>
)

interface CaseStudyProps {
  project: Project
  locale: Locale
}

export const CaseStudy = ({ project, locale }: Readonly<CaseStudyProps>) => {
  const t = copy[locale].caseStudy
  const text = project.text[locale]
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <JsonLd data={createProjectJsonLd(project, locale)} />
        <div id="home" className={container}>
          <Link
            className="mt-6 inline-flex min-h-11 items-center gap-2 text-muted transition-colors duration-150 hover:text-accent"
            href={`/${locale}#projects`}
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            {t.back}
          </Link>
          <h1 className="mt-8 text-4xl leading-[1.08] font-medium tracking-[-0.03em] wrap-anywhere md:mt-12 md:text-6xl">
            {project.name}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl md:leading-relaxed">
            {text.summary}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-6">
            <LiveAddress project={project} locale={locale} />
            {project.website && project.github ? (
              <a className={textLink} href={project.github}>
                {t.code}
              </a>
            ) : null}
            {project.website && !project.github ? (
              <span className="text-muted">{t.privateSource}</span>
            ) : null}
          </div>
          <figure className="mt-8 md:mt-12">
            <ProjectVisual
              project={project}
              locale={locale}
              sizes={visualSizes}
              priority
            />
            <figcaption className="mt-3 text-sm text-muted">
              {text.coverCaption}
            </figcaption>
          </figure>
          <dl className="mt-10 grid gap-6 pb-10 md:mt-12 md:grid-cols-4 md:gap-8 md:pb-12 [&_dt]:text-sm [&_dt]:text-muted">
            <div>
              <dt>{t.developer}</dt>
              <dd>
                <Link
                  className="underline decoration-ink/25 underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
                  href={`/${locale}`}
                >
                  {siteConfig.name}
                </Link>
              </dd>
            </div>
            <div>
              <dt>{t.role}</dt>
              <dd>{text.role}</dd>
            </div>
            <div>
              <dt>{t.scope}</dt>
              <dd>{text.scope}</dd>
            </div>
            <div>
              <dt>{t.tools}</dt>
              <dd>{project.tags.join(', ')}</dd>
            </div>
          </dl>
          <Chapter title={t.context}>
            <p>{text.context}</p>
          </Chapter>
          <Chapter title={t.contribution}>
            <p>{text.contribution}</p>
          </Chapter>
          <Chapter title={t.decisions}>
            <div className="space-y-8">
              {text.decisions.map(decision => (
                <div key={decision.title}>
                  <h3 className="font-medium">{decision.title}</h3>
                  <p className="mt-1 text-muted">{decision.text}</p>
                </div>
              ))}
            </div>
          </Chapter>
          <figure className="pb-10 md:pb-12">
            <ProjectVisual
              project={project}
              locale={locale}
              sizes={visualSizes}
              detail
            />
            <figcaption className="mt-3 text-sm text-muted">
              {text.detailCaption}
            </figcaption>
          </figure>
          <Chapter title={t.challenge}>
            <p>{text.challenge}</p>
          </Chapter>
          <Chapter title={t.result}>
            <p>{text.result}</p>
          </Chapter>
          <Link
            className="flex items-center justify-between gap-6 border-t border-line py-10 transition-colors duration-150 hover:text-accent md:py-12"
            href={projectPath(locale, next.slug)}
          >
            <span>
              <span className="block text-muted">{t.next}</span>
              <span className="text-2xl font-medium tracking-[-0.02em]">
                {next.name}
              </span>
            </span>
            <ArrowRight size={24} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  )
}
