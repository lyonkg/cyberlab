import { CheckCircle2, Compass, RotateCcw, Sparkles, XCircle } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getLevelSummary } from '../data/teaser'
import {
  DIAGNOSTIC_QUESTIONS,
  createBeginnerDiagnostic,
  evaluateDiagnostic,
} from '../lib/diagnostic'
import { useProgress } from '../hooks/useProgress'

export function DiagnosticPage() {
  const { progress, recordDiagnostic } = useProgress()
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [retaking, setRetaking] = useState(!progress.diagnostic)

  const showResult = Boolean(progress.diagnostic) && !retaking
  const result = progress.diagnostic

  const select = (qid: string, idx: number) => {
    setAnswers((a) => ({ ...a, [qid]: idx }))
  }

  const submit = () => {
    const evalRes = evaluateDiagnostic(answers)
    recordDiagnostic(evalRes)
    setRetaking(false)
  }

  const startAtLevel1 = () => {
    recordDiagnostic(createBeginnerDiagnostic())
    setRetaking(false)
  }

  if (showResult && result) {
    const levelMeta = getLevelSummary(result.placedLevel)
    return (
      <div className="space-y-6" data-testid="diagnostic-result">
        <div className="rounded-3xl border border-cyan-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/40 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-cyan-300 text-sm font-medium">
            <Compass className="h-4 w-4" /> Résultat de votre diagnostic initial
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            Votre point d’entrée recommandé : {levelMeta.title}
          </h1>
          <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
            Score obtenu : <strong className="text-cyan-300">{result.score}/{result.total}</strong>. Votre niveau recommandé est enregistré. Découvrez dès maintenant l’aperçu gratuit du module 1 ou consultez l’accès à la version complète.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/modules/digital-literacy"
              className="px-4 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm hover:bg-cyan-300"
            >
              Essayer l’aperçu du module 1
            </Link>
            <Link
              to="/mentor"
              className="px-4 py-2.5 rounded-xl border border-slate-600 text-sm text-slate-200 hover:bg-slate-800"
            >
              Voir le plan du Mentor
            </Link>
            <button
              type="button"
              onClick={() => {
                setAnswers({})
                setRetaking(true)
              }}
              className="px-4 py-2.5 rounded-xl border border-slate-700 text-sm text-slate-400 hover:text-white hover:bg-slate-800 flex items-center gap-1.5"
            >
              <RotateCcw className="h-4 w-4" /> Refaire le diagnostic
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="glass rounded-2xl p-5 space-y-3">
            <h2 className="font-semibold text-emerald-300 flex items-center gap-2 text-sm">
              <CheckCircle2 className="h-4 w-4" /> Points forts détectés
            </h2>
            {result.strengths.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-slate-200">
                {result.strengths.map((s) => (
                  <li key={s} className="flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg">
                    <span>{s}</span>
                    <span className="text-xs text-emerald-300">Maîtrisé</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-400">
                Vous partez de zéro — c’est idéal pour construire des bases solides dès le Niveau 1 !
              </p>
            )}
          </div>

          <div className="glass rounded-2xl p-5 space-y-3">
            <h2 className="font-semibold text-amber-300 flex items-center gap-2 text-sm">
              <XCircle className="h-4 w-4" /> Domaines à travailler en priorité
            </h2>
            {result.weaknesses.length > 0 ? (
              <ul className="space-y-1.5 text-sm text-slate-200">
                {result.weaknesses.map((w) => (
                  <li key={w} className="flex items-center justify-between bg-amber-500/10 border border-amber-500/20 px-3 py-2 rounded-lg">
                    <span>{w}</span>
                    <span className="text-xs text-amber-300">À renforcer</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-emerald-300">
                Bravo ! Aucune lacune majeure détectée sur les 5 niveaux.
              </p>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6" data-testid="diagnostic-form">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <p className="text-cyan-300 text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" /> Positionnement personnalisé
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">Diagnostic initial</h1>
          <p className="text-slate-400 text-sm mt-1 max-w-2xl">
            Répondez à ces 10 questions couvrant les 5 niveaux pour déterminer votre niveau d’entrée et débloquer
            automatiquement les prérequis correspondants (+50 XP).
          </p>
        </div>
        <button
          type="button"
          onClick={startAtLevel1}
          className="px-3.5 py-2 rounded-xl border border-slate-600 text-xs text-slate-200 hover:bg-slate-800"
        >
          Je débute complètement — aller au Niveau 1
        </button>
      </div>

      <div className="space-y-4">
        {DIAGNOSTIC_QUESTIONS.map((q, idx) => {
          const chosen = answers[q.id]
          return (
            <div key={q.id} className="glass rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-cyan-300 font-medium">{q.domain}</span>
                <span className="text-slate-500">Niveau {q.level}</span>
              </div>
              <p className="font-medium text-white">
                {idx + 1}. {q.prompt}
              </p>
              <div className="grid gap-2">
                {q.choices.map((choice, cIdx) => (
                  <button
                    key={cIdx}
                    type="button"
                    onClick={() => select(q.id, cIdx)}
                    className={
                      'text-left px-3.5 py-2.5 rounded-lg border text-sm transition ' +
                      (chosen === cIdx
                        ? 'border-cyan-400 bg-cyan-400/15 text-cyan-100'
                        : 'border-slate-700 bg-slate-900/60 text-slate-300 hover:border-slate-500')
                    }
                  >
                    {choice}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <span className="text-xs text-slate-400">
          Réponses sélectionnées : {Object.keys(answers).length}/{DIAGNOSTIC_QUESTIONS.length}
        </span>
        <button
          type="button"
          onClick={submit}
          disabled={Object.keys(answers).length < DIAGNOSTIC_QUESTIONS.length}
          className="px-5 py-2.5 rounded-xl bg-cyan-400 text-slate-950 font-semibold text-sm disabled:opacity-40 hover:bg-cyan-300"
        >
          Calculer mon niveau d’entrée
        </button>
      </div>
    </div>
  )
}
