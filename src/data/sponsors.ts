/**
 * Sponsors de CyberLab.
 * N’ajoutez ici que des sponsors réels, avec leur accord explicite.
 * Les logos doivent être placés dans public/sponsors/ (la CSP bloque les images externes).
 */

export type SponsorTier = 'supporter' | 'partner' | 'principal'

export interface Sponsor {
  name: string
  /** Chemin relatif à public/, par exemple 'sponsors/mon-entreprise.svg'. Laisser vide pour afficher le nom. */
  logoUrl?: string
  /** Site du sponsor (https://). */
  url: string
  tier: SponsorTier
  /** Module associé (partenaire ou sponsor principal). */
  moduleId?: string
  /** Lab présenté dans ce module (sponsor principal uniquement). Sans labId, tout le module est présenté. */
  labId?: string
}

export interface SponsorTierConfig {
  id: SponsorTier
  name: string
  priceEur: number
  description: string
  benefits: readonly string[]
}

export const SPONSOR_TIERS: readonly SponsorTierConfig[] = [
  {
    id: 'supporter',
    name: 'Supporter',
    priceEur: 50,
    description: 'Soutenez le maintien de l’aperçu gratuit et le développement de CyberLab.',
    benefits: [
      'Logo dans le README du dépôt GitHub',
      'Mention sur la page Sponsors',
      'Mention dans le pied de page du site',
    ],
  },
  {
    id: 'partner',
    name: 'Partenaire',
    priceEur: 250,
    description: 'Montrez votre entreprise aux apprenants près de votre domaine.',
    benefits: [
      'Tous les avantages du palier Supporter',
      'Logo sur la page d’accueil',
      'Lien dans un module lié à votre métier',
    ],
  },
  {
    id: 'principal',
    name: 'Sponsor principal',
    priceEur: 1000,
    description: 'Donnez une place centrale à votre engagement.',
    benefits: [
      'Tous les avantages du palier Partenaire',
      'Module ou lab « présenté par » votre entreprise',
      'Mention sur les certificats de niveau',
    ],
  },
]

/** Aucun sponsor réel pour le moment. */
export const SPONSORS: readonly Sponsor[] = []

/**
 * Passer à true uniquement lorsque la page GitHub Sponsors de lyonkg est publiée,
 * puis décommenter la ligne github de .github/FUNDING.yml.
 */
export const GITHUB_SPONSORS_ACTIVE = false

export const GITHUB_REPO_URL = 'https://github.com/lyonkg/cyberlab'
export const GITHUB_SPONSORS_URL = 'https://github.com/sponsors/lyonkg'
export const SPONSOR_ISSUE_URL = GITHUB_REPO_URL + '/issues/new?template=sponsoring.yml'

const TIER_RANK: Record<SponsorTier, number> = {
  supporter: 1,
  partner: 2,
  principal: 3,
}

export function formatSponsorPrice(priceEur: number): string {
  return String(priceEur).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €/mois'
}

export function getSponsorTier(id: SponsorTier): SponsorTierConfig {
  return SPONSOR_TIERS.find((t) => t.id === id) ?? SPONSOR_TIERS[0]
}

/** Sponsors principaux d’abord ; l’ordre de saisie est conservé au sein d’un même palier. */
export function sortedSponsors(list: readonly Sponsor[] = SPONSORS): Sponsor[] {
  return [...list].sort((a, b) => TIER_RANK[b.tier] - TIER_RANK[a.tier])
}

export function homeSponsors(list: readonly Sponsor[] = SPONSORS): Sponsor[] {
  return sortedSponsors(list).filter((s) => s.tier === 'partner' || s.tier === 'principal')
}

export function moduleSponsors(moduleId: string, list: readonly Sponsor[] = SPONSORS): Sponsor[] {
  return sortedSponsors(list).filter(
    (s) => s.moduleId === moduleId && (s.tier === 'partner' || s.tier === 'principal'),
  )
}

export function certificateSponsors(list: readonly Sponsor[] = SPONSORS): Sponsor[] {
  return list.filter((s) => s.tier === 'principal')
}

export function getSponsorCta(githubActive: boolean = GITHUB_SPONSORS_ACTIVE): {
  href: string
  label: string
  kind: 'github-sponsors' | 'issue'
} {
  return githubActive
    ? { href: GITHUB_SPONSORS_URL, label: 'Devenir sponsor sur GitHub', kind: 'github-sponsors' }
    : { href: SPONSOR_ISSUE_URL, label: 'Devenir sponsor', kind: 'issue' }
}

/** N’autorise que les liens web, jamais javascript: ou data:. */
export function safeSponsorUrl(url: string): string | undefined {
  try {
    const parsed = new URL(url)
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : undefined
  } catch {
    return undefined
  }
}

/**
 * Résout un logo local selon la base du site (/cyberlab/, ./ pour macOS).
 * La CSP n’autorise que les images du site et les images data:.
 */
export function resolveSponsorLogo(
  logoUrl: string | undefined,
  base: string = import.meta.env.BASE_URL,
): string | undefined {
  const value = logoUrl?.trim()
  if (!value) return undefined
  if (/^data:image\/(png|jpeg|gif|webp|svg\+xml)[;,]/i.test(value)) return value
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith('//') || value.includes('\\')) return undefined
  const prefix = base.endsWith('/') ? base : base + '/'
  const relative = value.replace(/^\/+/, '').replace(/^public\//, '')
  if (!relative || relative.split('/').includes('..')) return undefined
  return prefix + relative
}
