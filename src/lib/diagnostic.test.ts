import { describe, expect, it } from 'vitest'
import {
  DIAGNOSTIC_QUESTIONS,
  createBeginnerDiagnostic,
  evaluateDiagnostic,
} from './diagnostic'

describe('diagnostic evaluation', () => {
  it('contains 10 questions spanning levels 1 to 5', () => {
    expect(DIAGNOSTIC_QUESTIONS).toHaveLength(10)
    const levels = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.level))
    expect([...levels].sort()).toEqual([1, 2, 3, 4, 5])
  })

  it('places a user with 0 correct answers at Level 1', () => {
    const res = evaluateDiagnostic({})
    expect(res.score).toBe(0)
    expect(res.total).toBe(10)
    expect(res.placedLevel).toBe(1)
    expect(res.strengths).toEqual([])
    expect(res.weaknesses.length).toBeGreaterThan(0)
  })

  it('places a user who masters Level 1 at Level 2', () => {
    const answers: Record<string, number> = {}
    for (const q of DIAGNOSTIC_QUESTIONS.filter((q) => q.level === 1)) {
      answers[q.id] = q.correctIndex
    }
    const res = evaluateDiagnostic(answers)
    expect(res.score).toBe(2)
    expect(res.placedLevel).toBe(2)
  })

  it('places a user who answers every question correctly at Level 5', () => {
    const answers: Record<string, number> = {}
    for (const q of DIAGNOSTIC_QUESTIONS) {
      answers[q.id] = q.correctIndex
    }
    const res = evaluateDiagnostic(answers)
    expect(res.score).toBe(10)
    expect(res.placedLevel).toBe(5)
    expect(res.weaknesses).toEqual([])
    expect(res.strengths.length).toBeGreaterThan(0)
  })

  it('creates a valid Level 1 beginner placement', () => {
    const res = createBeginnerDiagnostic()
    expect(res.placedLevel).toBe(1)
    expect(res.score).toBe(0)
    expect(res.total).toBe(10)
  })
})
