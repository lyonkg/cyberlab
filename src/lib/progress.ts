import type { DiagnosticResult, LevelNumber, ProgressState, QuizHistoryEntry, QuizScoreRecord } from '../types'
import { LIMITS, clampInt, clampLength, isAppPath, isProgressId } from './validation'

const KEY = 'cyberlab-progress-v1'
export const PROGRESS_CHANGED_EVENT = 'cyberlab-progress-changed'
const MAX_QUIZ_HISTORY = 60

const EMPTY: ProgressState = {
  completedLessons: [],
  completedLabs: [],
  quizScores: {},
}

function emptyProgress(): ProgressState {
  return { completedLessons: [], completedLabs: [], quizScores: {} }
}

function uniqueIds(values: unknown, max: number = LIMITS.progressList): string[] {
  if (!Array.isArray(values)) return []
  const out: string[] = []
  const seen = new Set<string>()
  for (const v of values) {
    if (!isProgressId(v) || seen.has(v)) continue
    seen.add(v)
    out.push(v)
    if (out.length >= max) break
  }
  return out
}

function parseIsoDate(raw: unknown): string {
  return typeof raw === 'string' && raw.length <= 64 && !Number.isNaN(Date.parse(raw))
    ? raw
    : new Date(0).toISOString()
}

function parseQuizScores(raw: unknown): ProgressState['quizScores'] {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const out: ProgressState['quizScores'] = {}
  for (const [key, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!isProgressId(key) || !value || typeof value !== 'object' || Array.isArray(value)) continue
    const rec = value as Record<string, unknown>
    const score = clampInt(rec.score, 0, LIMITS.quizScore, 0)
    const total = clampInt(rec.total, 0, LIMITS.quizScore, 0)
    const at = parseIsoDate(rec.at)
    const entry: QuizScoreRecord = { score, total, at }
    const missed = uniqueIds(rec.missedQuestionIds, 30)
    if (missed.length > 0) entry.missedQuestionIds = missed
    out[key] = entry
    if (Object.keys(out).length >= LIMITS.progressList) break
  }
  return out
}

function parseQuizHistory(raw: unknown): QuizHistoryEntry[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const out: QuizHistoryEntry[] = []
  for (const item of raw) {
    if (!item || typeof item !== 'object' || Array.isArray(item)) continue
    const rec = item as Record<string, unknown>
    if (!isProgressId(rec.moduleId)) continue
    const score = clampInt(rec.score, 0, LIMITS.quizScore, 0)
    const total = clampInt(rec.total, 0, LIMITS.quizScore, 0)
    const at = parseIsoDate(rec.at)
    const entry: QuizHistoryEntry = { moduleId: rec.moduleId, score, total, at }
    const missed = uniqueIds(rec.missedQuestionIds, 30)
    if (missed.length > 0) entry.missedQuestionIds = missed
    out.push(entry)
    if (out.length >= MAX_QUIZ_HISTORY) break
  }
  return out.length > 0 ? out : undefined
}

function parseStringList(raw: unknown, max = 20): string[] {
  if (!Array.isArray(raw)) return []
  const out: string[] = []
  for (const v of raw) {
    if (typeof v !== 'string') continue
    const clean = clampLength(v.trim(), 80)
    if (clean && !out.includes(clean)) out.push(clean)
    if (out.length >= max) break
  }
  return out
}

function parseDiagnostic(raw: unknown): DiagnosticResult | undefined {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return undefined
  const rec = raw as Record<string, unknown>
  const lvl = clampInt(rec.placedLevel, 1, 5, 1) as LevelNumber
  const score = clampInt(rec.score, 0, 100, 0)
  const total = clampInt(rec.total, 1, 100, 10)
  const domainScores: Record<string, { score: number; total: number }> = {}
  if (rec.domainScores && typeof rec.domainScores === 'object' && !Array.isArray(rec.domainScores)) {
    for (const [k, v] of Object.entries(rec.domainScores as Record<string, unknown>)) {
      const key = clampLength(k.trim(), 80)
      if (!key || !v || typeof v !== 'object' || Array.isArray(v)) continue
      const d = v as Record<string, unknown>
      domainScores[key] = {
        score: clampInt(d.score, 0, 50, 0),
        total: clampInt(d.total, 0, 50, 0),
      }
      if (Object.keys(domainScores).length >= 20) break
    }
  }
  return {
    completedAt: parseIsoDate(rec.completedAt),
    placedLevel: lvl,
    score,
    total,
    domainScores,
    strengths: parseStringList(rec.strengths),
    weaknesses: parseStringList(rec.weaknesses),
  }
}

/** Parse and validate a localStorage payload. Invalid or oversized data is dropped. */
export function parseProgressState(raw: string | null | undefined): ProgressState {
  if (!raw || raw.length > LIMITS.progressJson) return emptyProgress()
  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return emptyProgress()
  }
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return emptyProgress()
  const obj = parsed as Record<string, unknown>
  const lastVisited = isAppPath(obj.lastVisited) ? obj.lastVisited : undefined
  const quizHistory = parseQuizHistory(obj.quizHistory)
  const diagnostic = parseDiagnostic(obj.diagnostic)
  const freeMode = typeof obj.freeMode === 'boolean' ? obj.freeMode : undefined
  const learnerName =
    typeof obj.learnerName === 'string' && obj.learnerName.trim().length > 0
      ? clampLength(obj.learnerName.trim(), 80)
      : undefined

  const state: ProgressState = {
    completedLessons: uniqueIds(obj.completedLessons),
    completedLabs: uniqueIds(obj.completedLabs),
    quizScores: parseQuizScores(obj.quizScores),
    lastVisited,
  }
  if (quizHistory) state.quizHistory = quizHistory
  if (diagnostic) state.diagnostic = diagnostic
  if (freeMode !== undefined) state.freeMode = freeMode
  if (learnerName !== undefined) state.learnerName = learnerName
  return state
}

export function loadProgress(): ProgressState {
  try {
    return parseProgressState(localStorage.getItem(KEY))
  } catch {
    return emptyProgress()
  }
}

export function saveProgress(state: ProgressState): void {
  try {
    const payload = JSON.stringify(state)
    if (payload.length > LIMITS.progressJson) return
    localStorage.setItem(KEY, payload)
    // storage events only fire in other tabs; notify hooks in the same document too.
    if (typeof window !== 'undefined') window.dispatchEvent(new Event(PROGRESS_CHANGED_EVENT))
  } catch {
    // QuotaExceeded or private-mode storage — keep the in-memory state only.
  }
}

export function markLessonComplete(lessonId: string): ProgressState {
  if (!isProgressId(lessonId)) return loadProgress()
  const p = loadProgress()
  if (!p.completedLessons.includes(lessonId)) {
    p.completedLessons = [...p.completedLessons, lessonId].slice(0, LIMITS.progressList)
    saveProgress(p)
  }
  return p
}

export function markLabComplete(labId: string): ProgressState {
  if (!isProgressId(labId)) return loadProgress()
  const p = loadProgress()
  if (!p.completedLabs.includes(labId)) {
    p.completedLabs = [...p.completedLabs, labId].slice(0, LIMITS.progressList)
    saveProgress(p)
  }
  return p
}

export function saveQuizScore(
  moduleId: string,
  score: number,
  total: number,
  missedQuestionIds?: string[],
): ProgressState {
  if (!isProgressId(moduleId)) return loadProgress()
  const p = loadProgress()
  const clampedScore = clampInt(score, 0, LIMITS.quizScore, 0)
  const clampedTotal = clampInt(total, 0, LIMITS.quizScore, 0)
  const at = new Date().toISOString()
  const cleanMissed = uniqueIds(missedQuestionIds, 30)
  const record: QuizScoreRecord = {
    score: clampedScore,
    total: clampedTotal,
    at,
    ...(cleanMissed.length > 0 ? { missedQuestionIds: cleanMissed } : {}),
  }
  p.quizScores = {
    ...p.quizScores,
    [moduleId]: record,
  }
  const historyEntry: QuizHistoryEntry = {
    moduleId,
    score: clampedScore,
    total: clampedTotal,
    at,
    ...(cleanMissed.length > 0 ? { missedQuestionIds: cleanMissed } : {}),
  }
  p.quizHistory = [...(p.quizHistory ?? []), historyEntry].slice(-MAX_QUIZ_HISTORY)
  saveProgress(p)
  return p
}

export function saveDiagnosticResult(result: DiagnosticResult): ProgressState {
  const p = loadProgress()
  p.diagnostic = result
  saveProgress(p)
  return p
}

export function setFreeMode(enabled: boolean): ProgressState {
  const p = loadProgress()
  p.freeMode = enabled
  saveProgress(p)
  return p
}

export function setLearnerName(name: string): ProgressState {
  const p = loadProgress()
  const clean = clampLength(name.trim(), 80)
  if (clean) p.learnerName = clean
  else delete p.learnerName
  saveProgress(p)
  return p
}

export function setLastVisited(path: string): ProgressState {
  const p = loadProgress()
  if (isAppPath(path)) {
    p.lastVisited = path
    saveProgress(p)
  }
  return p
}

export function resetProgress(): ProgressState {
  const empty = emptyProgress()
  saveProgress(empty)
  return empty
}

export function progressPercent(totalLessons: number, totalLabs: number, totalQuizzes: number): number {
  const p = loadProgress()
  const lessonPts = p.completedLessons.length
  const labPts = p.completedLabs.length
  const quizPts = Object.keys(p.quizScores).length
  const total = totalLessons + totalLabs + totalQuizzes
  if (total === 0) return 0
  return Math.min(100, Math.round(((lessonPts + labPts + quizPts) / total) * 100))
}

export { KEY as PROGRESS_STORAGE_KEY, EMPTY, emptyProgress }
