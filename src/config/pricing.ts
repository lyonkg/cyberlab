/**
 * Single source of truth for CyberLab freemium pricing and teaser boundaries.
 * Override the displayed price via VITE_PRICE_LABEL at build time.
 */
export const PRICE_LABEL =
  ((import.meta.env.VITE_PRICE_LABEL as string | undefined) ?? '').trim() || '29 €'

export const LICENSE_TYPE_LABEL = 'licence à vie · paiement unique'

export const TEASER_MODULE_ID = 'digital-literacy' as const
export const TEASER_LESSON_IDS = new Set<string>(['dl-files', 'dl-urls'])
export const TEASER_LAB_IDS = new Set<string>(['digital-hygiene'])

export function isTeaserModule(moduleId: string): boolean {
  return moduleId === TEASER_MODULE_ID
}

export function isTeaserLab(labId: string): boolean {
  return TEASER_LAB_IDS.has(labId)
}

export function isTeaserLesson(lessonId: string): boolean {
  return TEASER_LESSON_IDS.has(lessonId)
}
