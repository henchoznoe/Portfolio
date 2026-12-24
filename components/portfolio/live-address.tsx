import { ArrowUpRight } from 'lucide-react'
import { copy, type Locale } from '@/lib/config/portfolio'
import type { Project } from '@/lib/config/projects'
import { cn } from '@/lib/utils/cn'

interface LiveAddressProps {
  project: Project
  locale: Locale
  className?: string
}

/** Signs each project with the address where it can really be visited. */
export const LiveAddress = ({
  project,
  locale,
  className,
}: Readonly<LiveAddressProps>) => {
  const href = project.website ?? project.github
  if (!href)
    return (
      <span className={cn('inline-flex min-h-11 items-center', className)}>
        {copy[locale].caseStudy.internal}
      </span>
    )
  return (
    <a
      className={cn(
        'inline-flex min-h-11 items-center gap-1.5 font-medium text-accent transition-colors duration-150 hover:text-accent-strong',
        className,
      )}
      href={href}
    >
      {href.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}
      <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
    </a>
  )
}
