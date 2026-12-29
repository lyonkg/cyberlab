import type { LessonSection, LevelNumber, LevelSummary, TeaserModule } from '../types'

export const PROGRAM_STATS = {
  levels: 5,
  modules: 13,
  lessons: 46,
  labs: 24,
  quizzes: 13,
} as const

export const LEVEL_SUMMARIES: LevelSummary[] = [
  {
    level: 1,
    title: 'Niveau 1 — Débutant total',
    subtitle: 'Culture numérique et fondamentaux du Web',
    description:
      'Maîtriser les fichiers, les URLs, le navigateur, les réflexes d’hygiène numérique et le fonctionnement des échanges sur Internet.',
    moduleCount: 2,
    labCount: 2,
    hasFreePreview: true,
  },
  {
    level: 2,
    title: 'Niveau 2 — Initié',
    subtitle: 'Systèmes, environnement isolé et réseau',
    description:
      'Prendre en main le terminal, monter un laboratoire de pratique isolé et comprendre le filtrage réseau.',
    moduleCount: 3,
    labCount: 6,
  },
  {
    level: 3,
    title: 'Niveau 3 — Intermédiaire',
    subtitle: 'Cryptographie, défense et ingénierie sociale',
    description:
      'Protéger la confidentialité et l’intégrité des données, bâtir une défense en profondeur et déjouer les tentatives de manipulation.',
    moduleCount: 3,
    labCount: 6,
  },
  {
    level: 4,
    title: 'Niveau 4 — Avancé',
    subtitle: 'Menaces réseau, systèmes et sans-fil',
    description:
      'Comprendre les vecteurs d’attaque avancés sur les postes, le réseau et les badges sans contact, ainsi que leurs contre-mesures.',
    moduleCount: 4,
    labCount: 6,
  },
  {
    level: 5,
    title: 'Niveau 5 — Expert',
    subtitle: 'Sécurité applicative et bases de données',
    description:
      'Identifier les vulnérabilités applicatives avancées et les corriger durablement par conception.',
    moduleCount: 1,
    labCount: 4,
  },
]

export function getLevelSummary(level: LevelNumber): LevelSummary {
  return LEVEL_SUMMARIES.find((l) => l.level === level) ?? LEVEL_SUMMARIES[0]
}

export const DIGITAL_LITERACY_TEASER_LESSONS: LessonSection[] = [
  {
    id: 'dl-files',
    title: 'Fichiers, extensions et pièges classiques',
    content:
      'Un fichier possède un nom et une extension (par exemple .pdf, .png, .docx, .exe ou .dmg). Par défaut, certains systèmes masquent les extensions connues : un attaquant en profite avec une double extension comme facture.pdf.exe, qui s’exécute comme un programme et non comme un document. Vérifiez toujours l’extension réelle et la provenance avant d’ouvrir une pièce jointe ou un installeur.',
  },
  {
    id: 'dl-urls',
    title: 'Lire une URL et comprendre son navigateur',
    content:
      'Dans https://compte.banque.fr/login, le schéma est https, le domaine principal est banque.fr (juste avant le premier slash) et compte est un sous-domaine. Un piège courant consiste à écrire https://banque.fr.verification-securite.example : le vrai domaine appartient à verification-securite.example ! Contrôlez aussi les permissions accordées aux sites (caméra, micro, notifications, extensions) et supprimez celles que vous n’utilisez plus.',
  },
]

export const TEASER_MODULE: TeaserModule = {
  id: 'digital-literacy',
  title: 'Culture numérique de base',
  description:
    'Fichiers et extensions, anatomie d’une URL, permissions du navigateur et premiers réflexes d’hygiène numérique.',
  level: 1,
  path: '/modules/digital-literacy',
  lessons: DIGITAL_LITERACY_TEASER_LESSONS,
  totalLessons: 3,
  labId: 'digital-hygiene',
  labTitle: 'Trier les situations à risque (hygiène numérique)',
}
