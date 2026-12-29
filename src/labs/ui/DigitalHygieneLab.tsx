import { CheckCircle2, ShieldAlert, ShieldCheck, XCircle } from 'lucide-react'
import { useState } from 'react'
import { markLabComplete } from '../../lib/progress'

interface HygieneCase {
  id: string
  category: string
  title: string
  artifact: string
  detail: string
  safe: boolean
  explanation: string
}

const CASES: HygieneCase[] = [
  {
    id: 'url-spoof',
    category: 'URL suspecte',
    title: 'Lien de connexion reçu par SMS',
    artifact: 'https://ameli.fr.remboursement-sante.example/connexion',
    detail: 'Un message vous invite à confirmer votre RIB pour recevoir un remboursement sous 24 h.',
    safe: false,
    explanation:
      'Le véritable domaine avant le premier slash est « remboursement-sante.example », et non « ameli.fr ». Le cadenas HTTPS ne prouve jamais l’honnêteté d’un domaine.',
  },
  {
    id: 'double-ext',
    category: 'Pièce jointe',
    title: 'Facture reçue d’un fournisseur inconnu',
    artifact: 'facture_mars_2026.pdf.exe',
    detail: 'L’icône ressemble à un document PDF classique dans le dossier Téléchargements.',
    safe: false,
    explanation:
      'C’est une double extension : la dernière extension (.exe) en fait un programme exécutable potentiellement malveillant.',
  },
  {
    id: 'official-url',
    category: 'Navigation Web',
    title: 'Accès direct par favori vérifié',
    artifact: 'https://www.service-public.fr/particuliers/vosdroits/N19803',
    detail: 'Vous avez ouvert le site officiel depuis vos marque-pages et le domaine principal est bien service-public.fr.',
    safe: true,
    explanation:
      'Le schéma est HTTPS, le domaine principal est officiel (service-public.fr) et l’accès vient d’un favori vérifié.',
  },
  {
    id: 'browser-perm',
    category: 'Permissions navigateur',
    title: 'Demande d’un site de recettes de cuisine',
    artifact: 'recettes-rapides.example demande : Notifications + Presse-papiers + Caméra',
    detail: 'Une fenêtre surgit dès l’ouverture de la page avant même de lire la recette.',
    safe: false,
    explanation:
      'Un site de recettes n’a besoin ni de votre caméra, ni de votre presse-papiers, ni de vos notifications. Refusez ces permissions abusives.',
  },
  {
    id: 'backup-321',
    category: 'Sauvegarde',
    title: 'Stratégie de sauvegarde personnelle',
    artifact: 'Copie 1 : ordinateur · Copie 2 : disque USB débranché · Copie 3 : cloud chiffré',
    detail: 'Sauvegarde hebdomadaire testée une fois par mois.',
    safe: true,
    explanation:
      'Cette organisation respecte la règle 3-2-1 (3 copies, 2 supports distincts, 1 copie hors site / hors ligne) et protège contre les pannes comme contre les ransomwares.',
  },
  {
    id: 'os-update',
    category: 'Mises à jour',
    title: 'Correctifs de sécurité reportés',
    artifact: 'Navigateur non mis à jour depuis 9 mois · Compte administrateur utilisé au quotidien',
    detail: 'Les notifications de mise à jour ont été désactivées pour éviter les redémarrages.',
    safe: false,
    explanation:
      'Un navigateur obsolète expose à des failles déjà publiques, et un compte administrateur amplifie les dégâts en cas d’infection.',
  },
]

export function DigitalHygieneLab() {
  const [answers, setAnswers] = useState<Record<string, boolean>>({})

  const answeredCount = Object.keys(answers).length
  const correctCount = CASES.filter((c) => answers[c.id] === c.safe).length
  const allAnswered = answeredCount === CASES.length

  const decide = (id: string, isSafeChoice: boolean) => {
    const next = { ...answers, [id]: isSafeChoice }
    setAnswers(next)
    if (Object.keys(next).length === CASES.length) {
      markLabComplete('digital-hygiene')
    }
  }

  return (
    <div className="space-y-4" data-testid="lab-digital-hygiene">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-lg font-semibold text-white">Audit d’hygiène numérique</h3>
          <p className="text-sm text-slate-400">
            Inspectez chaque situation et décidez si elle est <strong className="text-emerald-300">Sûre</strong> ou{' '}
            <strong className="text-rose-300">Risquée</strong>.
          </p>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-slate-800 text-cyan-300 border border-slate-700">
          Analysés : {answeredCount}/{CASES.length} · Score : {correctCount}/{CASES.length}
        </span>
      </div>

      <div className="grid gap-3">
        {CASES.map((item) => {
          const picked = answers[item.id]
          const hasPicked = picked !== undefined
          const isCorrect = hasPicked && picked === item.safe

          return (
            <div key={item.id} className="rounded-xl border border-slate-700/80 bg-slate-900/60 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider text-cyan-300 font-semibold">
                  {item.category}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => decide(item.id, true)}
                    className={
                      'px-3 py-1 rounded-lg text-xs font-medium border transition flex items-center gap-1 ' +
                      (picked === true
                        ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                        : 'border-slate-700 text-slate-300 hover:border-emerald-500/50')
                    }
                  >
                    <ShieldCheck className="h-3.5 w-3.5" /> Sûr
                  </button>
                  <button
                    type="button"
                    onClick={() => decide(item.id, false)}
                    className={
                      'px-3 py-1 rounded-lg text-xs font-medium border transition flex items-center gap-1 ' +
                      (picked === false
                        ? 'border-rose-400 bg-rose-500/20 text-rose-200'
                        : 'border-slate-700 text-slate-300 hover:border-rose-500/50')
                    }
                  >
                    <ShieldAlert className="h-3.5 w-3.5" /> Risqué
                  </button>
                </div>
              </div>

              <p className="font-medium text-white text-sm">{item.title}</p>
              <code className="block text-xs bg-slate-950/90 text-cyan-200 px-3 py-2 rounded-lg border border-slate-800 break-all">
                {item.artifact}
              </code>
              <p className="text-xs text-slate-400">{item.detail}</p>

              {hasPicked && (
                <div
                  className={
                    'flex items-start gap-2 text-xs p-2.5 rounded-lg border ' +
                    (isCorrect
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                      : 'bg-rose-500/10 border-rose-500/30 text-rose-200')
                  }
                >
                  {isCorrect ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  )}
                  <p>
                    <strong>{isCorrect ? 'Bien vu !' : 'Attention :'}</strong> {item.explanation}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {allAnswered && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-200 flex items-center justify-between flex-wrap gap-2">
          <span>
            Lab validé ! Vous avez identifié correctement {correctCount} situation(s) sur {CASES.length}.
          </span>
          <button
            type="button"
            onClick={() => setAnswers({})}
            className="px-3 py-1 rounded-lg border border-emerald-400/50 text-xs hover:bg-emerald-500/20"
          >
            Recommencer l’audit
          </button>
        </div>
      )}
    </div>
  )
}
