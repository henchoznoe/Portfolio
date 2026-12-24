import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { JsonLd } from '@/components/seo/json-ld'
import {
  copy,
  type Locale,
  projectPath,
  siteConfig,
} from '@/lib/config/portfolio'
import {
  additionalProjects,
  type Project,
  projects,
} from '@/lib/config/projects'
import { createPortfolioJsonLd } from '@/lib/config/seo'
import { button, container, heading, textLink } from '@/lib/styles'
import { cn } from '@/lib/utils/cn'
import { Footer } from './footer'
import { LiveAddress } from './live-address'
import { ProjectVisual } from './project-visual'
import { Section } from './section'

interface ProjectCardProps {
  project: Project
  locale: Locale
  wide: boolean
}

const ProjectCard = ({ project, locale, wide }: Readonly<ProjectCardProps>) => {
  const text = project.text[locale]
  return (
    <article
      className={cn(
        'group relative',
        wide && 'md:col-span-2 lg:grid lg:grid-cols-[2fr_1fr] lg:gap-10',
      )}
    >
      <ProjectVisual
        project={project}
        locale={locale}
        sizes={
          wide
            ? '(max-width: 1023px) 94vw, 780px'
            : '(max-width: 767px) 94vw, 580px'
        }
      />
      <div className={cn('mt-5', wide && 'lg:mt-0 lg:self-end')}>
        <h3 className="text-2xl font-medium tracking-[-0.02em]">
          <Link
            className="transition-colors duration-150 after:absolute after:inset-0 after:rounded-xl group-hover:text-accent focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-accent"
            href={projectPath(locale, project.slug)}
          >
            {project.name}
          </Link>
        </h3>
        <p className="mt-2 max-w-lg">{text.summary}</p>
        <p className="mt-3 text-sm text-muted">{project.tags.join(', ')}</p>
        <LiveAddress
          project={project}
          locale={locale}
          className="relative z-1 mt-1 text-sm"
        />
      </div>
    </article>
  )
}

interface HomeProps {
  locale: Locale
}

export const Home = ({ locale }: Readonly<HomeProps>) => {
  const t = copy[locale]
  return (
    <>
      <main id="main-content" tabIndex={-1}>
        <JsonLd data={createPortfolioJsonLd(locale)} />
        <section
          id="home"
          className={cn(
            container,
            'grid gap-8 py-12 md:grid-cols-[1fr_240px] md:items-center md:gap-12 md:py-16 lg:grid-cols-[1fr_320px] lg:gap-20',
          )}
        >
          <div>
            <h1 className="text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-balance lg:text-6xl">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted">{t.hero.intro}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link className={button} href={`/${locale}#projects`}>
                {t.hero.work}
              </Link>
              <a className={textLink} href={`mailto:${siteConfig.email}`}>
                {t.hero.contact}
              </a>
            </div>
          </div>
          <Image
            className="size-28 rounded-xl object-cover max-md:order-first md:h-auto md:w-full"
            src="/img/noe-henchoz.jpeg"
            alt={t.hero.portrait}
            width={800}
            height={800}
            sizes="(max-width: 767px) 112px, 320px"
            preload
          />
        </section>
        <section id="projects" className={container}>
          <div className="pt-4 pb-16 md:pb-24">
            <h2 className={heading}>{t.projects.title}</h2>
            <p className="mt-2 max-w-3xl text-muted">{t.projects.intro}</p>
            <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  locale={locale}
                  wide={index % 3 === 0}
                />
              ))}
            </div>
          </div>
        </section>
        <Section id="more" title={t.projects.more} intro={t.projects.moreIntro}>
          <ul className="divide-y divide-line">
            {additionalProjects.map(project => (
              <li key={project.name}>
                <a
                  className="grid grid-cols-[1fr_20px] items-center gap-x-4 py-4 transition-colors duration-150 hover:text-accent lg:grid-cols-[1fr_1.5fr_20px]"
                  href={project.href}
                >
                  <span className="font-medium">{project.name}</span>
                  <span className="text-muted max-lg:row-start-2">
                    {project.type[locale]}
                  </span>
                  <ArrowUpRight
                    className="text-muted"
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Section>
        <Section
          id="about"
          title={t.about.title}
          intro={t.about.intro}
          link={
            <a className={cn(textLink, 'mt-4')} href={siteConfig.linkedin}>
              LinkedIn
            </a>
          }
        >
          <div className="space-y-12">
            {[
              { title: t.about.experience, items: t.about.experiences },
              { title: t.about.education, items: t.about.educationItems },
            ].map(group => (
              <div key={group.title}>
                <h3 className="text-xl font-medium tracking-[-0.01em]">
                  {group.title}
                </h3>
                {group.items.map(item => (
                  <article
                    key={item.organization}
                    className="mt-6 grid gap-x-8 gap-y-1 lg:grid-cols-[180px_1fr]"
                  >
                    <p className="text-muted">{item.date}</p>
                    <div>
                      <h4 className="font-medium">{item.organization}</h4>
                      <p>{item.title}</p>
                      <p className="text-sm text-muted">{item.location}</p>
                      <p className="mt-2 max-w-lg text-muted">
                        {item.description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </Section>
        <Section id="skills" title={t.skills.title} intro={t.skills.intro}>
          <div className="space-y-12">
            {t.skills.groups.map(group => (
              <article key={group.title}>
                <h3 className="text-xl font-medium tracking-[-0.01em]">
                  {group.title}
                </h3>
                <p className="mt-1 text-muted">{group.description}</p>
                <p className="mt-3 max-w-2xl text-lg">
                  {group.skills.join(', ')}
                </p>
                <Link
                  className={cn(textLink, 'mt-1')}
                  href={projectPath(locale, group.project)}
                >
                  {group.example}
                </Link>
              </article>
            ))}
          </div>
        </Section>
        <Section id="life" title={t.interests.title} intro={t.interests.intro}>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            {t.interests.items.map(item => (
              <article key={item.title}>
                <h3 className="text-xl font-medium tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-muted">{item.description}</p>
              </article>
            ))}
          </div>
        </Section>
      </main>
      <Footer locale={locale} />
    </>
  )
}
