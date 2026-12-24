import type { ReactNode } from 'react'
import { container, heading } from '@/lib/styles'

interface SectionProps {
  id: string
  title: string
  intro: string
  link?: ReactNode
  children: ReactNode
}

export const Section = ({
  id,
  title,
  intro,
  link,
  children,
}: Readonly<SectionProps>) => (
  <section id={id} className={container}>
    <div className="grid gap-10 border-t border-line py-16 md:grid-cols-[1fr_2fr] md:gap-12 md:py-24">
      <div>
        <h2 className={heading}>{title}</h2>
        <p className="mt-4 max-w-sm text-muted">{intro}</p>
        {link}
      </div>
      <div>{children}</div>
    </div>
  </section>
)
