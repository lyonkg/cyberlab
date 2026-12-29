import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { PaywallGate } from './components/PaywallGate'
import { HomePage } from './pages/HomePage'

// Route-level code splitting: only Home ships in the entry chunk.
const ModulePage = lazy(() => import('./pages/ModulePage').then((m) => ({ default: m.ModulePage })))
const DiagnosticPage = lazy(() =>
  import('./pages/DiagnosticPage').then((m) => ({ default: m.DiagnosticPage })),
)
const SponsorsPage = lazy(() => import('./pages/SponsorsPage').then((m) => ({ default: m.SponsorsPage })))
const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })))

const Loading = () => <p className="text-sm text-slate-400 py-10 text-center">Chargement…</p>

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/diagnostic" element={<DiagnosticPage />} />
          <Route path="/modules/:moduleId" element={<ModulePage />} />
          <Route path="/sponsors" element={<SponsorsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/path"
            element={
              <PaywallGate
                title="Parcours guidé de zéro à expert"
                description="Le parcours complet en 5 niveaux et 13 modules est inclus dans la licence CyberLab."
              />
            }
          />
          <Route
            path="/labs"
            element={
              <PaywallGate
                title="Catalogue des 24 labs interactifs"
                description="Essayez le lab d’hygiène numérique dans l’aperçu du module 1 ; les 23 autres labs sont inclus dans la licence complète."
              />
            }
          />
          <Route
            path="/mentor"
            element={
              <PaywallGate
                title="Mode Mentor personnalisé"
                description="Le suivi adaptatif et le plan de révision personnalisé sont inclus dans la licence CyberLab."
              />
            }
          />
          <Route
            path="/progress"
            element={
              <PaywallGate
                title="Progression, badges et certificats"
                description="Le tableau de bord complet et les certificats vérifiables de niveau sont inclus dans la licence CyberLab."
              />
            }
          />
          <Route
            path="/tools"
            element={
              <PaywallGate
                title="Outils réseau interactifs"
                description="Les outils de diagnostic et d’inspection réseau sont réservés aux titulaires de la licence CyberLab."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
