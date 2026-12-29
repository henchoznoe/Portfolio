export const locales = ['fr', 'en'] as const
export type Locale = (typeof locales)[number]
export type Localized<T> = Record<Locale, T>

export const isLocale = (value: string): value is Locale =>
  value === 'fr' || value === 'en'

export const projectPath = (locale: Locale, slug: string) =>
  `/${locale}/${locale === 'fr' ? 'projets' : 'projects'}/${slug}`

export const siteConfig = {
  name: 'Noé Henchoz',
  shortName: 'Noé',
  url: 'https://henchoznoe.ch',
  email: 'henchoznoe@gmail.com',
  github: 'https://github.com/henchoznoe',
  linkedin: 'https://www.linkedin.com/in/henchoznoe/',
  location: 'Bulle, Fribourg, CH',
  title: {
    fr: 'Noé Henchoz, développeur web à Bulle (Suisse)',
    en: 'Noé Henchoz, web developer in Bulle, Switzerland',
  },
  description: {
    fr: 'Noé Henchoz est étudiant en informatique à la HEIA-FR et développeur web à Bulle. Il a réalisé Arbeauté, Belouga Tournament et Aparté Events.',
    en: 'Noé Henchoz is a computer science student at HEIA-FR and a web developer in Bulle, Switzerland. He built Arbeauté, Belouga Tournament and Aparté Events.',
  },
} as const

interface TimelineItem {
  organization: string
  title: string
  date: string
  location: string
  description: string
}

interface SkillGroup {
  title: string
  description: string
  skills: string[]
  example: string
  project: string
}

interface PortfolioCopy {
  nav: {
    projects: string
    about: string
    skills: string
    contact: string
    label: string
    menu: string
    close: string
    skip: string
    home: string
  }
  hero: {
    title: string
    intro: string
    work: string
    contact: string
    portrait: string
  }
  projects: {
    title: string
    intro: string
    read: string
    more: string
    moreIntro: string
  }
  about: {
    title: string
    intro: string
    experience: string
    education: string
    experiences: TimelineItem[]
    educationItems: TimelineItem[]
  }
  skills: { title: string; intro: string; groups: SkillGroup[] }
  interests: {
    title: string
    intro: string
    items: { title: string; description: string }[]
  }
  contact: {
    title: string
    intro: string
    email: string
    top: string
    credit: string
  }
  caseStudy: {
    back: string
    developer: string
    role: string
    scope: string
    tools: string
    context: string
    contribution: string
    decisions: string
    challenge: string
    result: string
    code: string
    internal: string
    privateSource: string
    next: string
  }
}

export const copy: Localized<PortfolioCopy> = {
  fr: {
    nav: {
      projects: 'Projets',
      about: 'Parcours',
      skills: 'Compétences',
      contact: 'Contact',
      label: 'Navigation principale',
      menu: 'Ouvrir le menu',
      close: 'Fermer le menu',
      skip: 'Aller au contenu',
      home: 'Accueil de Noé Henchoz',
    },
    hero: {
      title: 'Noé Henchoz développe des sites et des applications web à Bulle',
      intro:
        'Étudiant en informatique à la HEIA-FR, orientation développement logiciel. J’ai réalisé la réservation en ligne d’un institut de beauté, une plateforme de tournois e-sport et le site d’un collectif de musique électronique.',
      work: 'Voir mes projets',
      contact: 'M’écrire',
      portrait: 'Portrait de Noé Henchoz',
    },
    projects: {
      title: 'Projets',
      intro:
        'Applications web, outils développeur et projets de formation. Voici une sélection de ce que je construis.',
      read: 'Découvrir le projet',
      more: 'Autres projets',
      moreIntro: 'D’autres projets, à explorer directement.',
    },
    about: {
      title: 'Parcours',
      intro:
        'Mon parcours a commencé à l’EMF, s’est enrichi d’un stage en Irlande et se poursuit à la HEIA-FR. En parallèle des études, je travaille chez Migros et développe mes projets.',
      experience: 'Expériences professionnelles',
      education: 'Formation',
      experiences: [
        {
          organization: 'Migros Neuchâtel-Fribourg',
          title: 'Aide polyvalent · Vente',
          date: 'Mai 2025 — aujourd’hui',
          location: 'La Tour-de-Trême, Suisse · Temps partiel',
          description:
            'Emploi étudiant au Centre La Tour, en parallèle de mes études. Vente, gestion de la caisse et mise en rayon.',
        },
        {
          organization: 'Armour by Granite',
          title: 'Développeur web full-stack',
          date: 'Sept. — déc. 2023',
          location: 'Galway, Irlande · Stage',
          description:
            'Quatre mois de développement web dans un environnement professionnel anglophone, avec Next.js et Node.js.',
        },
      ],
      educationItems: [
        {
          organization: 'HEIA-FR',
          title: 'Bachelor en informatique',
          date: 'Sept. 2024 — juin 2028, fin prévue',
          location: 'Fribourg, Suisse',
          description:
            'Informatique et systèmes de communication, orientation développement logiciel. Formation en cours depuis septembre 2024.',
        },
        {
          organization: 'École des Métiers de Fribourg',
          title: 'CFC d’informaticien d’entreprise',
          date: '2020 — 2024',
          location: 'Fribourg, Suisse',
          description:
            'CFC avec maturité professionnelle technique. Des bases en développement, en administration système et en réseaux.',
        },
      ],
    },
    skills: {
      title: 'Compétences',
      intro:
        'Des technologies utilisées en formation, en stage et dans mes réalisations personnelles.',
      groups: [
        {
          title: 'Interfaces & applications',
          description:
            'Construire les écrans, les interactions et les parcours d’une application web.',
          skills: [
            'TypeScript',
            'React',
            'React Router',
            'Next.js',
            'HTML / CSS',
            'Tailwind CSS',
          ],
          example: 'En pratique : la refonte de NetViewer',
          project: 'netviewer',
        },
        {
          title: 'Backend & données',
          description:
            'Relier une interface aux données et donner forme à la logique métier.',
          skills: [
            'Java',
            'Node.js',
            'Express',
            'NestJS',
            'SQL',
            'PostgreSQL',
            'Prisma',
            'PHP',
            'MariaDB',
            'JAX-RS',
          ],
          example: 'En pratique : les réservations d’Arbeauté',
          project: 'arbeaute',
        },
        {
          title: 'Outils & livraison',
          description:
            'Versionner, tester et déployer les projets, puis les faire évoluer.',
          skills: [
            'Git',
            'GitLab',
            'GitLab CI/CD',
            'GitHub Actions',
            'Docker',
            'Kubernetes (bases)',
            'Vercel',
            'Biome',
          ],
          example: 'En pratique : les outils et tests de GitSetup',
          project: 'gitsetup',
        },
      ],
    },
    interests: {
      title: 'En dehors du code',
      intro:
        'Le sport occupe une vraie place dans mon quotidien. J’aime l’intensité de l’effort, me dépasser et observer ma progression.',
      items: [
        {
          title: 'Musculation',
          description:
            'J’aime pousser mes limites et voir les résultats au fil du temps. La musculation me correspond particulièrement : un sport individuel dans lequel je peux avancer à mon rythme et mesurer ma progression.',
        },
        {
          title: 'Alimentation',
          description:
            'Je porte aussi une attention particulière à ce que je mange. Je me suis beaucoup renseigné sur la nutrition pour mieux comprendre mon alimentation et faire des choix adaptés à ma pratique sportive.',
        },
      ],
    },
    contact: {
      title: 'On en discute ?',
      intro:
        'Une opportunité, un projet ou simplement l’envie d’échanger sur le développement. Vous pouvez m’écrire.',
      email: 'M’écrire un e-mail',
      top: 'Retour en haut',
      credit: 'Conçu et développé à Bulle, Suisse',
    },
    caseStudy: {
      back: 'Tous les projets',
      developer: 'Développeur',
      role: 'Contribution',
      scope: 'Contexte',
      tools: 'Technologies',
      context: 'Le point de départ',
      contribution: 'Ma contribution',
      decisions: 'Les choix techniques',
      challenge: 'Une difficulté concrète',
      result: 'Le résultat',
      code: 'Explorer le code',
      internal: 'Projet interne à l’EMF',
      privateSource: 'Code source privé',
      next: 'Projet suivant',
    },
  },
  en: {
    nav: {
      projects: 'Projects',
      about: 'Background',
      skills: 'Skills',
      contact: 'Contact',
      label: 'Main navigation',
      menu: 'Open menu',
      close: 'Close menu',
      skip: 'Skip to content',
      home: 'Noé Henchoz home',
    },
    hero: {
      title:
        'Noé Henchoz builds websites and web applications in Bulle, Switzerland',
      intro:
        'Computer science student at HEIA-FR, specialising in software development. I built the online booking of a beauty salon, an esports tournament platform and the website of an electronic music collective.',
      work: 'See my projects',
      contact: 'Email me',
      portrait: 'Portrait of Noé Henchoz',
    },
    projects: {
      title: 'Projects',
      intro:
        'Web applications, developer tools and coursework. A selection of what I build.',
      read: 'Explore the project',
      more: 'Other projects',
      moreIntro: 'More projects to explore directly.',
    },
    about: {
      title: 'Background',
      intro:
        'My path started at EMF, took me to Ireland for an internship and continues at HEIA-FR. Alongside my studies, I work at Migros and develop my own projects.',
      experience: 'Professional experience',
      education: 'Education',
      experiences: [
        {
          organization: 'Migros Neuchâtel-Fribourg',
          title: 'Retail assistant',
          date: 'May 2025 — present',
          location: 'La Tour-de-Trême, Switzerland · Part-time',
          description:
            'A student job at Centre La Tour alongside my studies. Sales, checkout operations and shelf stocking.',
        },
        {
          organization: 'Armour by Granite',
          title: 'Full-stack web developer',
          date: 'Sep. — Dec. 2023',
          location: 'Galway, Ireland · Internship',
          description:
            'Four months of web development in an English-speaking professional environment, working with Next.js and Node.js.',
        },
      ],
      educationItems: [
        {
          organization: 'HEIA-FR',
          title: 'BSc in Computer Science',
          date: 'Sep. 2024 — June 2028, expected',
          location: 'Fribourg, Switzerland',
          description:
            'Computer Science and Communication Systems, software engineering orientation. Studying since September 2024.',
        },
        {
          organization: 'École des Métiers de Fribourg',
          title: 'Federal VET Diploma in IT',
          date: '2020 — 2024',
          location: 'Fribourg, Switzerland',
          description:
            'Federal VET Diploma in corporate IT with a technical vocational baccalaureate. Foundations in software development, systems administration and networking.',
        },
      ],
    },
    skills: {
      title: 'Skills',
      intro:
        'Technologies I use in coursework, professional experience and personal projects.',
      groups: [
        {
          title: 'Interfaces & applications',
          description:
            'Building screens, interactions and user journeys for web applications.',
          skills: [
            'TypeScript',
            'React',
            'React Router',
            'Next.js',
            'HTML / CSS',
            'Tailwind CSS',
          ],
          example: 'In practice: the NetViewer redesign',
          project: 'netviewer',
        },
        {
          title: 'Backend & data',
          description:
            'Connecting interfaces to data and implementing business logic.',
          skills: [
            'Java',
            'Node.js',
            'Express',
            'NestJS',
            'SQL',
            'PostgreSQL',
            'Prisma',
            'PHP',
            'MariaDB',
            'JAX-RS',
          ],
          example: 'In practice: bookings for Arbeauté',
          project: 'arbeaute',
        },
        {
          title: 'Tools & delivery',
          description:
            'Versioning, testing and deploying projects, then maintaining them.',
          skills: [
            'Git',
            'GitLab',
            'GitLab CI/CD',
            'GitHub Actions',
            'Docker',
            'Kubernetes (basics)',
            'Vercel',
            'Biome',
          ],
          example: 'In practice: GitSetup’s tooling and tests',
          project: 'gitsetup',
        },
      ],
    },
    interests: {
      title: 'Outside of code',
      intro:
        'Sport is a real part of my everyday life. I enjoy the intensity of physical effort, pushing myself and seeing my progress.',
      items: [
        {
          title: 'Strength training',
          description:
            'I enjoy pushing my limits and seeing results over time. Strength training suits me particularly well: an individual sport where I can move at my own pace and measure my progress.',
        },
        {
          title: 'Nutrition',
          description:
            'I also pay close attention to what I eat. I have spent time learning about nutrition to better understand my diet and make choices that support my training.',
        },
      ],
    },
    contact: {
      title: 'Let’s talk',
      intro:
        'An opportunity, a project or a conversation about development. Feel free to get in touch.',
      email: 'Send me an email',
      top: 'Back to top',
      credit: 'Designed and developed in Bulle, Switzerland',
    },
    caseStudy: {
      back: 'All projects',
      developer: 'Developer',
      role: 'Contribution',
      scope: 'Context',
      tools: 'Technologies',
      context: 'The starting point',
      contribution: 'My contribution',
      decisions: 'Technical decisions',
      challenge: 'A practical challenge',
      result: 'The result',
      code: 'Explore the code',
      internal: 'Internal EMF project',
      privateSource: 'Private source code',
      next: 'Next project',
    },
  },
}
