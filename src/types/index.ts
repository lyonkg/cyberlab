export type LevelNumber = 1 | 2 | 3 | 4 | 5

export interface LevelSummary {
  level: LevelNumber
  title: string
  subtitle: string
  description: string
  moduleCount: number
  labCount: number
  hasFreePreview?: boolean
}

export interface LessonSection {
  id: string
  title: string
  content: string
}

export interface TeaserModule {
  id: 'digital-literacy'
  title: string
  description: string
  level: LevelNumber
  path: string
  lessons: LessonSection[]
  totalLessons: number
  labId: 'digital-hygiene'
  labTitle: string
}

export interface QuizScoreRecord {
  score: number
  total: number
  at: string
  missedQuestionIds?: string[]
}

export interface QuizHistoryEntry {
  moduleId: string
  score: number
  total: number
  at: string
  missedQuestionIds?: string[]
}

export interface DiagnosticResult {
  completedAt: string
  placedLevel: LevelNumber
  score: number
  total: number
  domainScores: Record<string, { score: number; total: number }>
  strengths: string[]
  weaknesses: string[]
}

export interface ProgressState {
  completedLessons: string[]
  completedLabs: string[]
  quizScores: Record<string, QuizScoreRecord>
  quizHistory?: QuizHistoryEntry[]
  diagnostic?: DiagnosticResult
  freeMode?: boolean
  learnerName?: string
  lastVisited?: string
}
