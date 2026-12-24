'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import type { copy, Locale } from '@/lib/config/portfolio'
import { container, wordmark } from '@/lib/styles'
import { cn } from '@/lib/utils/cn'

interface HeaderProps {
  locale: Locale
  labels: (typeof copy)['fr']['nav']
}

export const Header = ({ locale, labels }: Readonly<HeaderProps>) => {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [section, setSection] = useState('')
  const menuButton = useRef<HTMLButtonElement>(null)
  const otherLocale = locale === 'fr' ? 'en' : 'fr'
  const alternate = pathname
    .replace(/^\/(fr|en)/, `/${otherLocale}`)
    .replace(
      /\/(projets|projects)\//,
      otherLocale === 'fr' ? '/projets/' : '/projects/',
    )
  const links = [
    { id: 'projects', label: labels.projects },
    { id: 'about', label: labels.about },
    { id: 'skills', label: labels.skills },
    { id: 'contact', label: labels.contact },
  ]

  useEffect(() => {
    if (pathname !== `/${locale}`) return
    const updateSection = () => {
      const current = [
        'home',
        'projects',
        'more',
        'about',
        'skills',
        'life',
        'contact',
      ].findLast(id => {
        const element = document.getElementById(id)
        return (
          element &&
          element.getBoundingClientRect().top <= window.innerHeight / 3
        )
      })
      setSection(current && current !== 'home' ? `#${current}` : '')
    }
    updateSection()
    window.addEventListener('scroll', updateSection, { passive: true })
    window.addEventListener('hashchange', updateSection)
    return () => {
      window.removeEventListener('scroll', updateSection)
      window.removeEventListener('hashchange', updateSection)
    }
  }, [locale, pathname])

  useEffect(() => {
    if (!open) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className={cn(container, 'flex h-16 items-center gap-6')}>
        <Link
          href={`/${locale}`}
          className={cn(wordmark, 'mr-auto')}
          aria-label={`N/H — ${labels.home}`}
          onClick={() => setOpen(false)}
        >
          N<span>/</span>H
        </Link>
        <nav className="hidden gap-8 md:flex" aria-label={labels.label}>
          {links.map(link => (
            <Link
              key={link.id}
              className="inline-flex min-h-11 items-center transition-colors duration-150 hover:text-accent"
              href={`/${locale}#${link.id}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a
          className="inline-flex min-h-11 items-center gap-1.5 text-sm text-muted transition-colors duration-150 hover:text-accent md:ml-4"
          href={`${alternate}${pathname === `/${locale}` ? section : ''}`}
          hrefLang={otherLocale}
          lang={otherLocale}
          aria-label={`${locale.toUpperCase()} / ${otherLocale.toUpperCase()} — ${otherLocale === 'en' ? 'Read in English' : 'Lire en français'}`}
          onClick={() => {
            const secure =
              window.location.protocol === 'https:' ? '; Secure' : ''
            // biome-ignore lint/suspicious/noDocumentCookie: Keep language preferences compatible with browsers without the Cookie Store API.
            document.cookie = `portfolio-locale=${otherLocale}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
          }}
        >
          <span className="font-semibold text-ink">{locale.toUpperCase()}</span>
          <span aria-hidden="true">/</span>
          <span>{otherLocale.toUpperCase()}</span>
        </a>
        <button
          ref={menuButton}
          className="-mr-2.5 flex size-11 items-center justify-center md:hidden"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? labels.close : labels.menu}
          onClick={() => setOpen(value => !value)}
        >
          {open ? (
            <X size={22} strokeWidth={1.5} />
          ) : (
            <Menu size={22} strokeWidth={1.5} />
          )}
        </button>
      </div>
      <nav
        id="mobile-menu"
        className="absolute inset-x-0 top-full border-b border-line bg-paper px-5 py-2 md:hidden"
        aria-label={labels.label}
        hidden={!open}
      >
        {links.map(link => (
          <Link
            key={link.id}
            className="flex min-h-12 items-center text-lg"
            href={`/${locale}#${link.id}`}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
