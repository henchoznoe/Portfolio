import type { Metadata } from 'next'
import './globals.css'
import { button, container, textLink, wordmark } from '@/lib/styles'
import { cn } from '@/lib/utils/cn'

export const metadata: Metadata = {
  title: '404 — Noé Henchoz',
  robots: { index: false, follow: false },
}

const NotFound = () => {
  return (
    <html lang="fr">
      <body>
        <main className={cn(container, 'pt-12 pb-20 md:pt-20')}>
          <a className={wordmark} href="/fr">
            N<span>/</span>H
          </a>
          <p className="mt-24 mb-4 text-muted">404</p>
          <h1 className="text-4xl leading-[1.08] font-medium tracking-[-0.03em] md:text-6xl">
            Cette page n’existe pas
          </h1>
          <p className="mt-4 text-muted" lang="en">
            This page could not be found.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a className={button} href="/fr">
              Accueil en français
            </a>
            <a className={textLink} href="/en" lang="en">
              English home
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}

export default NotFound
