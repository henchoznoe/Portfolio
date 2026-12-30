import type { Localized } from './portfolio'

interface ProjectText {
  category: string
  summary: string
  role: string
  scope: string
  context: string
  contribution: string
  decisions: { title: string; text: string }[]
  challenge: string
  result: string
  coverCaption: string
  detailCaption: string
}

export interface Project {
  slug: string
  /** Date of the last change to the case study's facts (sitemap and JSON-LD). */
  updated: string
  name: string
  tags: string[]
  kind: 'website' | 'cli' | 'internal'
  website?: string
  github?: string
  cover?: string
  detailImage?: string
  text: Localized<ProjectText>
}

export const projects: Project[] = [
  {
    slug: 'arbeaute',
    updated: '2026-12-30',
    name: 'Arbeauté',
    kind: 'website',
    tags: ['React Router', 'TypeScript', 'PHP', 'MariaDB', 'GitHub Actions'],
    website: 'https://www.arbeaute-bulle.ch',
    github: 'https://github.com/henchoznoe/Arbeaute',
    cover: '/work/captures/arbeaute-homepage.jpg',
    detailImage: '/work/captures/arbeaute-booking.jpg',
    text: {
      fr: {
        category: 'Site et réservation en ligne',
        summary:
          'Le site d’un institut de beauté à Bulle, sa réservation en ligne et l’outil avec lequel il gère ses journées.',
        role: 'Conception, développement et mise en production',
        scope: 'Institut de beauté indépendant · Bulle',
        context:
          'Arbeauté est tenu par une seule personne, qui reçoit sur rendez-vous. Le site doit présenter les soins, laisser la clientèle réserver à toute heure et donner à la praticienne un outil pour organiser ses journées. La première version tournait sur Next.js et PostgreSQL, sur mon propre compte Vercel. L’institut devait pouvoir posséder et payer lui-même son hébergement.',
        contribution:
          'J’ai réécrit l’application pour un hébergement mutualisé Hostinger, au nom de l’institut : pages publiques prérendues avec React Router, API en PHP et base MariaDB. J’ai aussi repensé l’identité visuelle, le parcours de réservation et l’administration. La nouvelle version est en ligne depuis le 22 décembre 2026, et son code est public.',
        decisions: [
          {
            title: 'Réserver sans compte ni mot de passe',
            text: 'La réservation pose une question par écran : le soin, la date, les coordonnées, la vérification. On peut enchaîner plusieurs soins, choisir plusieurs dates ou utiliser une séance de forfait. Pour retrouver ses rendez-vous, un code reçu par e-mail suffit.',
          },
          {
            title: 'Une seule règle d’annulation',
            text: 'Le week-end ne compte pas dans le délai de 24 heures. Le site, les e-mails et les conditions générales suivent la même règle. Le premier rappel part deux jours ouvrables avant, à temps pour déplacer le rendez-vous, et le second la veille.',
          },
          {
            title: 'Un agenda comme page d’accueil',
            text: 'L’administration s’ouvre sur la semaine. Chaque rendez-vous signale une allergie, un formulaire à signer ou une première visite. Le reste suit : fiches clients, forfaits, pauses, historique, e-mails envoyés et bilan du mois ou de l’année.',
          },
          {
            title: 'Un catalogue modifiable sans développeur',
            text: 'Les pages des soins sont générées à l’avance pour être rapides et bien lues par Google. Quand l’institut modifie un soin ou un prix, le site l’affiche aussitôt, et les pages générées sont refaites la nuit suivante.',
          },
          {
            title: 'Une livraison contrôlée',
            text: 'GitHub Actions teste le site et l’API contre une vraie base MariaDB, puis déploie par SSH. Chaque mise en ligne sauvegarde les fichiers précédents et peut être annulée.',
          },
        ],
        challenge:
          'Deux personnes peuvent choisir la même heure au même moment. PostgreSQL savait refuser des rendez-vous qui se chevauchent avec une contrainte d’exclusion, que MariaDB ne propose pas. Chaque réservation prend donc un verrou avant de recalculer les heures libres, et des triggers relisent les rendez-vous au moment d’écrire. Même si le code se trompe, la base refuse le doublon.',
        result:
          'L’institut dispose d’un site, d’une réservation en ligne et d’un outil de gestion réunis au même endroit, sur un hébergement qui lui appartient.',
        coverCaption: 'L’accueil du site Arbeauté.',
        detailCaption: 'La première étape de la réservation : choisir un soin.',
      },
      en: {
        category: 'Website and online booking',
        summary:
          'The website of a beauty salon in Bulle, its online booking and the tool it uses to run its days.',
        role: 'Design, development and launch',
        scope: 'Independent beauty salon · Bulle',
        context:
          'Arbeauté is run by one person, by appointment only. The website has to present the treatments, let clients book at any time and give the practitioner a tool to organise her days. The first version ran on Next.js and PostgreSQL, on my own Vercel account. The salon needed to own and pay for its hosting itself.',
        contribution:
          'I rewrote the application for shared hosting at Hostinger, held in the salon’s name: public pages prerendered with React Router, a PHP API and a MariaDB database. I also redesigned the visual identity, the booking journey and the administration. The new version has been live since December 22, 2026, and its code is public.',
        decisions: [
          {
            title: 'Booking without an account or password',
            text: 'Booking asks one question per screen: treatment, date, contact details, review. Clients can combine several treatments, pick several dates or use a session from a package. A code sent by email is enough to find their appointments again.',
          },
          {
            title: 'One cancellation rule',
            text: 'Weekends do not count towards the 24-hour notice. The website, emails and terms all follow the same rule. The first reminder goes out two working days ahead, in time to move the appointment, and the second the day before.',
          },
          {
            title: 'The calendar as the home screen',
            text: 'The administration opens on the current week. Each appointment flags an allergy, a form to sign or a first visit. The rest follows: client records, packages, breaks, history, sent emails and a monthly or yearly report.',
          },
          {
            title: 'A catalogue the salon can edit',
            text: 'Treatment pages are generated ahead of time so they load quickly and read well for Google. When the salon changes a treatment or a price, the site shows it at once, and the generated pages are rebuilt the following night.',
          },
          {
            title: 'Checked delivery',
            text: 'GitHub Actions tests the website and the API against a real MariaDB database, then deploys over SSH. Each release backs up the previous files and can be rolled back.',
          },
        ],
        challenge:
          'Two people can pick the same time at the same moment. PostgreSQL could refuse overlapping appointments with an exclusion constraint, which MariaDB does not offer. Each booking therefore takes a lock before recalculating the free times, and triggers read the appointments again at the moment of writing. Even if the code is wrong, the database refuses the duplicate.',
        result:
          'The salon has a website, online booking and a management tool in one place, on hosting it owns.',
        coverCaption: 'The Arbeauté homepage.',
        detailCaption: 'The first step of a booking: choosing a treatment.',
      },
    },
  },
  {
    slug: 'le-caramel-artisanal',
    updated: '2026-12-26',
    name: 'Le Caramel Artisanal',
    kind: 'website',
    tags: ['React Router', 'TypeScript', 'PHP', 'GitHub Actions', 'Hostinger'],
    website: 'https://lecaramelartisanal.ch/',
    cover: '/work/captures/le-caramel-artisanal-workshop.jpg',
    text: {
      fr: {
        category: 'Site vitrine · Artisanat',
        summary:
          'Le site d’une famille de Rougemont qui fabrique ses caramels, construit autour des photos de l’atelier.',
        role: 'Refonte du site et automatisation de la livraison',
        scope: 'Entreprise familiale · Rougemont',
        context:
          'Le Caramel Artisanal présente les douceurs de la famille Yersin-Hoffer, à Rougemont. Le site met en valeur les produits, leur origine et l’histoire familiale, puis permet de prendre contact pour une demande. Il reste un site vitrine, sans vente en ligne.',
        contribution:
          'J’ai repensé le site en React et TypeScript avec React Router, des photographies adaptées aux écrans et des pages produits pré-rendues. En décembre 2026, j’ai refait le design autour de l’atelier : photos de la fabrication, titres factuels et plaque de caramel en 3D, dessinée en CSS, qui se découpe au défilement. Une API PHP traite les demandes de contact, et le lien d’un produit préremplit le formulaire pour une commande. J’ai aussi mis en place la CI et le déploiement vers Hostinger avec GitHub Actions.',
        decisions: [
          {
            title: 'Pré-rendre les pages',
            text: 'React Router génère le HTML de chaque page pendant le build. Les produits disposent de leurs propres URLs et métadonnées. En production, Hostinger sert les fichiers statiques et l’API PHP, sans serveur Node.js.',
          },
          {
            title: 'Contrôler avant de livrer',
            text: 'GitHub Actions vérifie le formatage, les types, les tests et le build. Un environnement Docker avec Apache, PHP et Mailpit contrôle les routes et les e-mails de test. Une simulation isolée vérifie aussi les scripts de déploiement et de retour arrière.',
          },
          {
            title: 'Déployer le même artefact',
            text: 'Après validation, la CI regroupe les fichiers statiques et les dépendances PHP de production dans une archive. Sur main, un job dépendant de ces contrôles récupère cet artefact et le transfère vers Hostinger par SSH/rsync. Les PR et develop exécutent les contrôles sans publier.',
          },
        ],
        challenge:
          'Moderniser le site tout en conservant un hébergement mutualisé React/PHP. La livraison doit préserver la configuration SMTP, les données de limitation des requêtes et les fichiers indépendants. Les scripts vérifient les fichiers avant publication, sauvegardent le site existant et conservent les anciennes ressources pour les onglets déjà ouverts.',
        result:
          'Le site est en ligne avec un catalogue de produits, une présentation de l’histoire familiale et un formulaire de contact. La pipeline relie les contrôles au déploiement sur Hostinger, puis vérifie les pages principales, la vraie réponse 404 et l’API, sans envoyer le formulaire de production.',
        coverCaption: 'L’accueil public du site Le Caramel Artisanal.',
        detailCaption:
          'Schéma de livraison : contrôles GitHub Actions, artefact React/PHP et transfert SSH/rsync vers Hostinger.',
      },
      en: {
        category: 'Showcase website · Artisan business',
        summary:
          'The website of a family in Rougemont that makes its own caramels, built around photographs of the workshop.',
        role: 'Website redesign and delivery automation',
        scope: 'Family business · Rougemont',
        context:
          'Le Caramel Artisanal showcases the sweets made by the Yersin-Hoffer family in Rougemont. The website presents the products, their origins and the family’s story, then lets visitors get in touch with an enquiry. It remains a showcase website, with no online shop.',
        contribution:
          'I redesigned the website in React and TypeScript with React Router, responsive photographs and pre-rendered product pages. In December 2026, I reworked the design around the workshop: photographs of the making, factual headings and a 3D slab of caramel, drawn in CSS, that is cut into squares as you scroll. A PHP API handles contact enquiries, and a product’s link prefills the form for an order. I also set up CI and deployment to Hostinger through GitHub Actions.',
        decisions: [
          {
            title: 'Pre-render the pages',
            text: 'React Router generates each page’s HTML at build time. Products have their own URLs and metadata. In production, Hostinger serves static files and the PHP API, with no Node.js server.',
          },
          {
            title: 'Check before delivering',
            text: 'GitHub Actions checks formatting, types, tests and the build. A Docker environment with Apache, PHP and Mailpit verifies routes and test emails. An isolated fixture also checks deployment and rollback scripts.',
          },
          {
            title: 'Deploy the same artifact',
            text: 'After validation, CI packages the static files and production PHP dependencies into an archive. On main, a job gated by those checks downloads that artifact and transfers it to Hostinger over SSH/rsync. Pull requests and develop run the checks without publishing.',
          },
        ],
        challenge:
          'Modernising the website while retaining shared React/PHP hosting. Delivery must preserve SMTP configuration, rate-limit data and unrelated files. The scripts verify files before publication, back up the existing site and retain previous assets for tabs that are already open.',
        result:
          'The website is live with a product catalogue, the family’s story and a contact form. The pipeline connects checks to deployment on Hostinger, then verifies key pages, a genuine 404 response and the API without submitting the production form.',
        coverCaption: 'The public Le Caramel Artisanal homepage.',
        detailCaption:
          'Delivery diagram: GitHub Actions checks, a React/PHP artifact and SSH/rsync transfer to Hostinger.',
      },
    },
  },
  {
    slug: 'belouga-tournament',
    updated: '2026-12-25',
    name: 'Belouga Tournament',
    kind: 'website',
    tags: ['Next.js', 'Discord', 'Stripe', 'PostgreSQL'],
    website: 'https://belougatournament.ch',
    github: 'https://github.com/henchoznoe/BelougaTournament',
    cover: '/work/captures/belouga-home.jpg',
    detailImage: '/work/captures/belouga-tournaments.jpg',
    text: {
      fr: {
        category: 'Plateforme web · E-sport',
        summary:
          'Une plateforme de tournois e-sport : inscriptions en solo ou en équipe, paiements et gestion des équipes.',
        role: 'Développement de la plateforme',
        scope: 'Organisation de tournois e-sport',
        context:
          "Un tournoi demande plus qu'une page d'inscription : il faut gérer les équipes, les places, les paiements et les informations utiles aux joueurs. Belouga Tournament rassemble ces fonctions autour d'une même plateforme.",
        contribution:
          "J'ai développé l'expérience publique et les outils d'administration. Le projet relie les comptes Discord, les inscriptions individuelles ou en équipe, les paiements Stripe et la gestion des tournois.",
        decisions: [
          {
            title: 'Se connecter avec Discord',
            text: "L'authentification repose sur Discord OAuth avec Better Auth, en cohérence avec les habitudes de la communauté.",
          },
          {
            title: 'Suivre le paiement côté serveur',
            text: "Stripe Checkout et les webhooks relient le paiement à l'état de l'inscription. Les places réservées, les expirations et les remboursements ont leur propre traitement.",
          },
          {
            title: "Centraliser l'organisation",
            text: 'Une administration réunit les tournois, les équipes, les inscriptions et les sponsors. Toornament et Twitch complètent la gestion des phases et la diffusion.',
          },
        ],
        challenge:
          "Une inscription payante peut être commencée puis abandonnée. La plateforme doit distinguer une place temporairement réservée d'une inscription confirmée, et réagir aux notifications de paiement sans compter deux fois la même opération.",
        result:
          "La plateforme propose un catalogue de tournois et des parcours d'inscription en solo ou en équipe. Les organisateurs disposent d'un back-office pour suivre les inscriptions et les paiements.",
        coverCaption: "L'accueil public de Belouga Tournament.",
        detailCaption: 'Le catalogue de tournois et ses filtres.',
      },
      en: {
        category: 'Web platform · Esports',
        summary:
          'An esports tournament platform: solo and team registration, payments and team management.',
        role: 'Platform development',
        scope: 'Esports tournament organisation',
        context:
          'A tournament needs more than a registration page: teams, places, payments and player information must all be managed. Belouga Tournament brings these functions together in one platform.',
        contribution:
          'I developed the public experience and administration tools. The project connects Discord accounts, individual and team registrations, Stripe payments and tournament management.',
        decisions: [
          {
            title: 'Sign in with Discord',
            text: "Authentication uses Discord OAuth with Better Auth, matching the community's existing habits.",
          },
          {
            title: 'Track payments on the server',
            text: 'Stripe Checkout and webhooks connect payments to registration status. Reserved places, expirations and refunds each have their own handling.',
          },
          {
            title: 'Centralise organisation',
            text: 'An administration area brings together tournaments, teams, registrations and sponsors. Toornament and Twitch support tournament stages and broadcasting.',
          },
        ],
        challenge:
          'A paid registration can be started and then abandoned. The platform needs to distinguish a temporarily reserved place from a confirmed registration and process payment notifications without counting the same operation twice.',
        result:
          'The platform provides a tournament catalogue and registration journeys for individuals and teams. Organisers have a back office to track registrations and payments.',
        coverCaption: 'The public Belouga Tournament homepage.',
        detailCaption: 'The tournament catalogue and its filters.',
      },
    },
  },
  {
    slug: 'aparte-events',
    updated: '2026-12-25',
    name: 'Aparté Events',
    kind: 'website',
    tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    website: 'https://aparte-events.ch',
    cover: '/work/captures/aparte-events-home.jpg',
    detailImage: '/work/captures/aparte-events-gallery.jpg',
    text: {
      fr: {
        category: 'Site bilingue · Musique et événements',
        summary:
          'Le site bilingue d’Aparté, collectif de musique électronique à Bulle et Fribourg, avec agenda, archives et galerie photo.',
        role: 'Développement et refonte du site',
        scope: 'Collectif de musique électronique · Bulle et Fribourg',
        context:
          'Aparté organise des soirées house en Suisse romande. Le site présente le collectif, annonce les prochaines dates et garde une trace des éditions passées, de la programmation aux photos.',
        contribution:
          'J’ai développé le site et adapté son identité visuelle au lancement d’Aparté. J’ai mis en place les pages françaises et anglaises, les archives des soirées, la galerie et les liens vers les réseaux et la communauté WhatsApp.',
        decisions: [
          {
            title: 'Des pages distinctes pour chaque langue',
            text: 'Le français et l’anglais ont leurs propres URL, titres et descriptions. Le sélecteur de langue mène à la page équivalente, y compris depuis les événements ou la galerie.',
          },
          {
            title: 'Garder les éditions passées accessibles',
            text: 'Les archives réunissent les lieux, horaires, tarifs et artistes. Entre deux annonces, l’accueil invite à consulter les éditions passées et à rejoindre la communauté.',
          },
          {
            title: 'Charger rapidement, télécharger en grand',
            text: 'La galerie affiche des miniatures WebP et réserve les JPEG en pleine définition à la visionneuse et au téléchargement. La visionneuse se parcourt au clavier et au toucher.',
          },
        ],
        challenge:
          'La refonte devait intégrer la nouvelle identité d’Aparté tout en conservant les informations des premières soirées. Le site distingue les annonces à venir, les archives et les photos de chaque édition publiée.',
        result:
          'Le site public présente le collectif et les soirées du Moderne et de La Remise, à Bulle. La première édition est aussi documentée dans une galerie dont les photos sont téléchargeables.',
        coverCaption:
          'L’accueil public d’Aparté, avec une photo de la soirée au Moderne.',
        detailCaption:
          'La galerie photo de la première soirée d’Aparté au Moderne.',
      },
      en: {
        category: 'Bilingual website · Music and events',
        summary:
          'The bilingual website for Aparté, an electronic music collective in Bulle and Fribourg, with event listings, archives and a photo gallery.',
        role: 'Website development and redesign',
        scope: 'Electronic music collective · Bulle and Fribourg',
        context:
          'Aparté organises house nights in French-speaking Switzerland. The website introduces the collective, announces upcoming dates and records past editions, from line-ups to photographs.',
        contribution:
          'I developed the website and adapted its visual identity for the Aparté launch. I built the French and English pages, event archives and gallery, and added links to social channels and the WhatsApp community.',
        decisions: [
          {
            title: 'Dedicated pages for each language',
            text: 'French and English each have their own URLs, titles and descriptions. The language switch opens the equivalent page, including from the event archive and gallery.',
          },
          {
            title: 'Keep past editions accessible',
            text: 'The archive records venues, times, admission and artists. Between announcements, the homepage invites visitors to browse past events and join the community.',
          },
          {
            title: 'Load quickly and download at full size',
            text: 'The gallery displays WebP thumbnails and uses full-resolution JPEGs in the viewer and for downloads. The viewer supports keyboard and touch navigation.',
          },
        ],
        challenge:
          'The redesign needed to carry over the first events while introducing Aparté’s new identity. The site distinguishes upcoming announcements, event archives and photos from the editions with a published gallery.',
        result:
          'The public site introduces the collective and its nights at Le Moderne and La Remise in Bulle. A gallery also documents the first edition with downloadable photos.',
        coverCaption:
          'The public Aparté homepage, featuring a photo from Le Moderne.',
        detailCaption:
          'The photo gallery from Aparté’s first night at Le Moderne.',
      },
    },
  },
  {
    slug: 'gitsetup',
    updated: '2026-12-25',
    name: 'GitSetup',
    kind: 'cli',
    tags: ['TypeScript', 'Node.js', 'Git', 'SSH / GPG'],
    github: 'https://github.com/henchoznoe/GitSetup',
    text: {
      fr: {
        category: 'Outil développeur · Open source',
        summary:
          'Un outil en ligne de commande qui configure Git, SSH et GPG sur un Mac, avec plusieurs identités.',
        role: "Développement d'un outil CLI",
        scope: 'Configuration Git sur macOS',
        context:
          'Configurer Git sur un nouveau Mac peut impliquer plusieurs identités, des clés SSH, la signature GPG et des hooks. GitSetup regroupe ces étapes dans un assistant en ligne de commande.',
        contribution:
          "J'ai développé un outil modulaire en TypeScript pour configurer cet environnement, soit avec un assistant interactif, soit à partir d'un fichier JSON. Les profils peuvent ensuite être ajoutés ou modifiés séparément.",
        decisions: [
          {
            title: 'Plusieurs identités',
            text: "Les profils regroupent les paramètres Git et SSH. Des hooks permettent de sélectionner l'identité en fonction de l'URL distante du dépôt.",
          },
          {
            title: "Prévisualiser avant d'appliquer",
            text: "Le mode dry-run décrit les modifications prévues. Des sauvegardes et des marqueurs délimitent les éléments gérés par l'outil.",
          },
          {
            title: 'Distribuer simplement',
            text: "Une installation via Homebrew complète l'installation depuis les sources. La configuration JSON permet de reproduire un environnement.",
          },
        ],
        challenge:
          "L'outil intervient sur une configuration personnelle qui peut déjà exister. Il doit préserver les réglages indépendants, détecter les changements nécessaires et rester prévisible lorsqu'on l'exécute plusieurs fois.",
        result:
          "GitSetup propose un assistant, une gestion des profils et une prévisualisation des changements. Son code et ses instructions d'installation sont disponibles sur GitHub.",
        coverCaption:
          'Un dry-run : GitSetup annonce ce qu’il ferait, sans rien modifier.',
        detailCaption: 'Les trois éléments reliés par un profil GitSetup.',
      },
      en: {
        category: 'Developer tool · Open source',
        summary:
          'A command-line tool that sets up Git, SSH and GPG on a Mac, with several identities.',
        role: 'CLI tool development',
        scope: 'Git configuration on macOS',
        context:
          'Setting up Git on a new Mac can involve multiple identities, SSH keys, GPG signing and hooks. GitSetup brings these steps together in a command-line assistant.',
        contribution:
          'I developed a modular TypeScript tool to configure this environment using either an interactive wizard or a JSON file. Profiles can then be added or edited individually.',
        decisions: [
          {
            title: 'Multiple identities',
            text: "Profiles group Git and SSH settings. Hooks select the identity based on a repository's remote URL.",
          },
          {
            title: 'Preview before applying',
            text: 'Dry-run mode describes the planned changes. Backups and markers isolate the configuration managed by the tool.',
          },
          {
            title: 'Straightforward distribution',
            text: 'A Homebrew installation complements installation from source. JSON configuration makes the setup reproducible.',
          },
        ],
        challenge:
          'The tool modifies a personal configuration that may already exist. It needs to preserve unrelated settings, detect necessary changes and remain predictable when run multiple times.',
        result:
          'GitSetup provides a wizard, profile management and a change preview. Its source code and installation instructions are available on GitHub.',
        coverCaption:
          'A dry run: GitSetup lists what it would do and changes nothing.',
        detailCaption: 'The three elements connected by a GitSetup profile.',
      },
    },
  },
  {
    slug: 'netviewer',
    updated: '2026-12-25',
    name: 'NetViewer',
    kind: 'internal',
    tags: ['React', 'TypeScript', 'Java / JAX-RS', 'MariaDB'],
    text: {
      fr: {
        category: 'Projet de formation · EMF',
        summary:
          'La nouvelle interface d’un outil qui configure le réseau des salles de classe de l’EMF.',
        role: 'Refonte frontend et contribution backend',
        scope: 'Projet interne EMF · Janv. — mai 2024',
        context:
          "NetViewer permet aux enseignants de l'EMF de préparer et de déployer des configurations réseau dans les salles de classe. Ils peuvent notamment regrouper des élèves dans des VLANs ou gérer leur accès à Internet.",
        contribution:
          "J'ai participé à la refonte technologique et visuelle de ce projet interne. Mon travail principal a été de remplacer le client Java EE, basé sur des Servlets et JSP, par une interface React et TypeScript. J'ai également contribué à améliorer le backend existant.",
        decisions: [
          {
            title: 'Moderniser le client',
            text: 'React et TypeScript remplacent la couche de présentation existante pour construire les écrans et leurs interactions.',
          },
          {
            title: 'Conserver le backend',
            text: "L'API reste sur JAX-RS. La refonte du frontend s'inscrit ainsi dans l'architecture de l'application existante.",
          },
          {
            title: "Garder l'usage au centre",
            text: "L'interface sert les opérations des enseignants : préparer des configurations et les appliquer aux postes des salles de classe.",
          },
        ],
        challenge:
          "Faire évoluer les technologies et le design tout en conservant les fonctions d'un outil interne existant. Le nouveau client devait continuer à dialoguer avec l'API et représenter correctement les configurations réseau.",
        result:
          "Une refonte du frontend en React et TypeScript, accompagnée de contributions au backend JAX-RS. Le projet étant interne à l'EMF, cette fiche en présente le contexte et l'architecture sans démo publique.",
        coverCaption:
          'Schéma de la refonte : une nouvelle interface, une API conservée.',
        detailCaption:
          "Vue simplifiée de l'usage : enseignant, configuration et salle de classe.",
      },
      en: {
        category: 'Coursework · EMF',
        summary:
          'The new interface of a tool that configures classroom networks at EMF.',
        role: 'Frontend redesign and backend contributions',
        scope: 'Internal EMF project · Jan. — May 2024',
        context:
          'NetViewer lets EMF teachers prepare and deploy network configurations in classrooms. They can group students into VLANs and manage their Internet access.',
        contribution:
          'I contributed to the technical and visual redesign of this internal project. My main task was to replace the Java EE client, built with Servlets and JSP, with a React and TypeScript interface. I also contributed improvements to the existing backend.',
        decisions: [
          {
            title: 'Modernise the client',
            text: 'React and TypeScript replace the existing presentation layer to build screens and interactions.',
          },
          {
            title: 'Keep the backend',
            text: 'The API stays on JAX-RS. The frontend redesign therefore works within the existing application architecture.',
          },
          {
            title: 'Focus on the actual workflow',
            text: "The interface supports teachers' tasks: preparing configurations and applying them to classroom workstations.",
          },
        ],
        challenge:
          'Updating the technology and design while retaining the functions of an existing internal tool. The new client needed to communicate with the API and represent network configurations correctly.',
        result:
          'A redesigned React and TypeScript frontend, with contributions to the JAX-RS backend. As this is an internal EMF project, this case study describes its context and architecture without a public demo.',
        coverCaption: 'Redesign diagram: a new interface, an existing API.',
        detailCaption:
          'A simplified workflow: teacher, configuration and classroom.',
      },
    },
  },
]

export const additionalProjects = [
  {
    name: 'Le Jardin des Étoiles',
    href: 'https://lejardindesetoiles.ch/',
    type: {
      fr: 'Site vitrine · Ateliers en forêt et chant prénatal',
      en: 'Showcase website · Forest workshops and prenatal singing',
    },
  },
  {
    name: 'Yoga avec Stéphanie',
    href: 'https://yoga.lejardindesetoiles.ch/',
    type: {
      fr: 'Site vitrine · Cours de yoga en Gruyère',
      en: 'Showcase website · Yoga classes in Gruyère',
    },
  },
  {
    name: 'NexTemplate',
    href: 'https://github.com/henchoznoe/NexTemplate',
    type: {
      fr: 'Socle Next.js · Authentification, données & CI',
      en: 'Next.js starter · Authentication, data & CI',
    },
  },
  {
    name: 'Shifty',
    href: 'https://shifty-prod.vercel.app',
    type: {
      fr: 'Application web · Disponibilités partagées',
      en: 'Web application · Shared availability',
    },
  },
  {
    name: 'Typify',
    href: 'https://github.com/henchoznoe/Typify',
    type: {
      fr: 'Template Typst · Documents académiques',
      en: 'Typst template · Academic documents',
    },
  },
]
