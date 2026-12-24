import { copy, type Locale, siteConfig } from '@/lib/config/portfolio'
import { container, heading, textLink } from '@/lib/styles'

interface FooterProps {
  locale: Locale
}

export const Footer = ({ locale }: Readonly<FooterProps>) => {
  const t = copy[locale].contact
  return (
    <footer id="contact" className="bg-soft">
      <div className={container}>
        <div className="grid gap-8 py-16 md:grid-cols-[1fr_2fr] md:gap-12 md:py-24">
          <div>
            <h2 className={heading}>{t.title}</h2>
            <p className="mt-4 max-w-sm text-muted">{t.intro}</p>
          </div>
          <div>
            <a
              className="text-xl font-medium tracking-[-0.02em] underline decoration-ink/25 decoration-1 underline-offset-8 transition-colors duration-150 hover:text-accent hover:decoration-accent md:text-4xl"
              href={`mailto:${siteConfig.email}`}
              aria-label={`${t.email} — ${siteConfig.email}`}
            >
              {siteConfig.email}
            </a>
            <div className="mt-6 flex gap-6">
              <a className={textLink} href={siteConfig.github}>
                GitHub
              </a>
              <a className={textLink} href={siteConfig.linkedin}>
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-ink/10 py-4 text-sm text-muted">
          <span>© {new Date().getFullYear()} Noé Henchoz</span>
          <span>{t.credit}</span>
          <a
            className="inline-flex min-h-11 items-center hover:text-accent"
            href="#home"
          >
            {t.top}
          </a>
        </div>
      </div>
    </footer>
  )
}
