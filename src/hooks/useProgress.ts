import { useCallback, useEffect, useState } from 'react'
import {
  loadProgress,
  PROGRESS_CHANGED_EVENT,
  markLabComplete,
  markLessonComplete,
  resetProgress,
  saveDiagnosticResult,
  saveQuizScore,
  setFreeMode,
  setLastVisited,
  setLearnerName,
} from '../lib/progress'
import type { DiagnosticResult, ProgressState } from '../types'

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress())

  useEffect(() => {
    const onStorage = () => setProgress(loadProgress())
    window.addEventListener('storage', onStorage)
    window.addEventListener(PROGRESS_CHANGED_EVENT, onStorage)
    return () => {
      window.removeEventListener('storage', onStorage)
      window.removeEventListener(PROGRESS_CHANGED_EVENT, onStorage)
    }
  }, [])

  const refresh = useCallback(() => setProgress(loadProgress()), [])

  return {
    progress,
    refresh,
    completeLesson: (id: string) => {
      setProgress(markLessonComplete(id))
    },
    completeLab: (id: string) => {
      setProgress(markLabComplete(id))
    },
    recordQuiz: (moduleId: string, score: number, total: number, missedQuestionIds?: string[]) => {
      setProgress(saveQuizScore(moduleId, score, total, missedQuestionIds))
    },
    recordDiagnostic: (result: DiagnosticResult) => {
      setProgress(saveDiagnosticResult(result))
    },
    toggleFreeMode: (enabled: boolean) => {
      setProgress(setFreeMode(enabled))
    },
    updateLearnerName: (name: string) => {
      setProgress(setLearnerName(name))
    },
    visit: (path: string) => {
      setProgress(setLastVisited(path))
    },
    reset: () => setProgress(resetProgress()),
  }
}
