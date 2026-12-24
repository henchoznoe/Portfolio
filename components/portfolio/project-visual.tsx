import { ArrowDown, ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type { Locale } from '@/lib/config/portfolio'
import type { Project } from '@/lib/config/projects'
import { cn } from '@/lib/utils/cn'

const frame =
  'relative aspect-video w-full overflow-hidden rounded-xl border border-line'
const box = 'rounded-lg border border-line bg-white px-4 py-3 @3xl:p-6'

interface ProjectVisualProps {
  project: Project
  locale: Locale
  sizes: string
  detail?: boolean
  priority?: boolean
}

export const ProjectVisual = ({
  project,
  locale,
  sizes,
  detail = false,
  priority = false,
}: Readonly<ProjectVisualProps>) => {
  const image = detail ? project.detailImage : project.cover
  if (image)
    return (
      <div className={frame}>
        <Image
          src={image}
          alt={project.text[locale][detail ? 'detailCaption' : 'coverCaption']}
          fill
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          className="object-cover object-top"
        />
      </div>
    )
  if (detail) return <Flow project={project} locale={locale} />
  return project.kind === 'cli' ? <DryRun /> : <InterfaceSwap locale={locale} />
}

/** Messages printed by GitSetup itself; the counts are an example. */
const DryRun = () => (
  <div className="@container">
    <div
      className={cn(
        frame,
        'flex flex-col justify-center border-transparent bg-ink px-6 font-mono text-[13px] leading-loose text-white/70 @lg:px-10 @lg:text-base @3xl:px-20 @3xl:text-2xl @3xl:leading-loose',
      )}
    >
      <p className="text-white">$ git-setup apply --dry-run</p>
      <p>Would create .gitconfig</p>
      <p>Would create .gitignore_global</p>
      <p>Would install 4 hook(s)</p>
      <p>Would create 2 SSH key(s)</p>
    </div>
  </div>
)

interface InterfaceSwapProps {
  locale: Locale
}

const InterfaceSwap = ({ locale }: Readonly<InterfaceSwapProps>) => {
  const fr = locale === 'fr'
  return (
    <div className="@container">
      <div
        className={cn(
          frame,
          'grid grid-cols-2 content-center gap-x-3 gap-y-2 bg-soft p-4 text-sm leading-snug @lg:gap-x-4 @lg:p-10 @lg:text-base @3xl:gap-x-6 @3xl:p-20 @3xl:text-2xl',
        )}
      >
        <p className="text-muted">{fr ? 'Avant' : 'Before'}</p>
        <p className="text-muted">{fr ? 'Après' : 'After'}</p>
        <p className={cn(box, 'bg-transparent text-muted')}>Servlets, JSP</p>
        <p className={cn(box, 'border-accent font-medium text-accent')}>
          React, TypeScript
        </p>
        <ArrowDown
          className="col-span-2 mx-auto text-muted"
          size={18}
          strokeWidth={1.5}
          aria-hidden="true"
        />
        <p className={cn(box, 'col-span-2 text-center')}>
          {fr ? 'API JAX-RS conservée' : 'Existing JAX-RS API'}
        </p>
      </div>
    </div>
  )
}

interface FlowProps {
  project: Project
  locale: Locale
}

const Flow = ({ project, locale }: Readonly<FlowProps>) => {
  const fr = locale === 'fr'
  const steps =
    project.slug === 'le-caramel-artisanal'
      ? [
          ['GitHub Actions', fr ? 'Contrôles' : 'Checks'],
          [fr ? 'Artefact' : 'Artifact', 'React, PHP'],
          ['Hostinger', 'SSH, rsync'],
        ]
      : project.kind === 'cli'
        ? [
            ['Git', fr ? 'Identité' : 'Identity'],
            ['SSH', fr ? 'Connexion' : 'Connection'],
            ['GPG', fr ? 'Signature' : 'Signing'],
          ]
        : [
            [
              fr ? 'Enseignant' : 'Teacher',
              fr ? 'Prépare la configuration' : 'Prepares the configuration',
            ],
            ['NetViewer', fr ? 'La déploie' : 'Deploys it'],
            [fr ? 'Salle de classe' : 'Classroom', 'VLANs, Internet'],
          ]
  return (
    <ol className="grid gap-8 rounded-xl border border-line bg-soft p-6 md:grid-cols-3 md:p-12">
      {steps.map(([title, text], index) => (
        <li
          className="relative rounded-lg border border-line bg-white p-5"
          key={title}
        >
          <p className="text-lg font-medium">{title}</p>
          <p className="text-muted">{text}</p>
          {index > 0 && project.kind !== 'cli' ? (
            <ArrowRight
              className="absolute -top-6 left-1/2 -translate-x-1/2 rotate-90 text-muted md:top-1/2 md:-left-6 md:translate-x-0 md:-translate-y-1/2 md:rotate-0"
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
            />
          ) : null}
        </li>
      ))}
    </ol>
  )
}
