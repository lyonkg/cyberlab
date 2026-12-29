import { Lock } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { LessonCard } from '../components/LessonCard'
import { PaywallGate } from '../components/PaywallGate'
import { LabSponsorNotice, ModuleSponsorNotice } from '../components/Sponsors'
import { PRICE_LABEL, isTeaserModule } from '../config/pricing'
import { TEASER_MODULE, getLevelSummary } from '../data/teaser'
import { useProgress } from '../hooks/useProgress'
import { LabRenderer } from '../labs/ui'

type Tab = 'lessons' | 'labs' | 'quiz'

export function ModulePage() {
  const { moduleId } = useParams()
  const { progress, completeLesson } = useProgress()
  const [tab, setTab] = useState<Tab>('lessons')

  const tabs = useMemo(
    () =>
      [
        { id: 'lessons' as const, label: 'Leçons (aperçu)' },
        { id: 'labs' as const, label: 'Lab démo' },
        { id: 'quiz' as const, label: 'Quiz (payant)' },
      ] as const,
    [],
  )

  if (!moduleId || !isTeaserModule(moduleId)) {
    return (
      <div className="space-y-6">
        <div className="text-xs text-slate-500">
          <Link to="/" className="hover:text-cyan-300">
            ← Retour à l’accueil
          </Link>
        </div>
        <PaywallGate
          title="Module réservé à la version complète"
          description="Ce module et ses labs interactifs font partie de la licence complète CyberLab. Aucun contenu payant n’est chargé sans licence active."
        />
      </div>
    )
  }

  const levelMeta = getLevelSummary(TEASER_MODULE.level)
  const lockedLessonCount = Math.max(0, TEASER_MODULE.totalLessons - TEASER_MODULE.lessons.length)

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-3 text-xs text-slate-500">
          <Link to="/" className="hover:text-cyan-300">
            ← Accueil
          </Link>
          <span>·</span>
          <span className="text-cyan-300">{levelMeta.title}</span>
          <span>·</span>
          <span className="text-emerald-300 font-semibold">Aperçu gratuit</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white mt-1">{TEASER_MODULE.title}</h1>
        <p className="text-slate-400 mt-2 max-w-2xl">{TEASER_MODULE.description}</p>
        <ModuleSponsorNotice moduleId={TEASER_MODULE.id} />
      </div>

      <div className="flex gap-1 p-1 rounded-xl bg-slate-900/80 border border-slate-700 w-fit flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={
              'px-3.5 py-1.5 rounded-lg text-sm font-medium transition ' +
              (tab === t.id
                ? 'bg-cyan-400 text-slate-950'
                : 'text-slate-300 hover:text-white hover:bg-slate-800')
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'lessons' && (
        <div className="space-y-4">
          {TEASER_MODULE.lessons.map((lesson) => (
            <LessonCard
              key={lesson.id}
              lesson={lesson}
              completed={progress.completedLessons.includes(lesson.id)}
              onComplete={() => completeLesson(lesson.id)}
            />
          ))}
          {lockedLessonCount > 0 && (
            <div className="rounded-2xl border border-amber-400/30 bg-amber-950/20 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Lock className="h-5 w-5 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-white">
                    +{lockedLessonCount} leçon supplémentaire et le quiz complet réservés à la licence
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    Débloquez l’intégralité des 13 modules (46 leçons, 24 labs, 13 quiz) pour {PRICE_LABEL} (licence à vie).
                  </p>
                </div>
              </div>
              <Link
                to="/login"
                className="shrink-0 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-300 transition"
              >
                Voir l’accès complet
              </Link>
            </div>
          )}
        </div>
      )}

      {tab === 'labs' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">{TEASER_MODULE.labTitle}</h2>
            <span className="text-xs text-emerald-300 font-medium">Lab de démonstration gratuit</span>
          </div>
          <LabSponsorNotice moduleId={TEASER_MODULE.id} labId={TEASER_MODULE.labId} />
          <LabRenderer labId={TEASER_MODULE.labId} />
        </div>
      )}

      {tab === 'quiz' && (
        <PaywallGate
          title="Quiz complet du module verrouillé"
          description="Les 13 quiz avec correction immédiate, historique de scores et certificats de niveau sont inclus dans la licence CyberLab."
        />
      )}
    </div>
  )
}
