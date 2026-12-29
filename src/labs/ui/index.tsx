import { lazy, Suspense, useRef, type ComponentType, type LazyExoticComponent } from 'react'
import { FullscreenButton } from '../../components/FullscreenButton'

const named = <K extends string>(loader: () => Promise<Record<K, ComponentType>>, name: K) =>
  lazy(() => loader().then((m) => ({ default: m[name] })))

export const LAB_TITLES: Record<string, string> = {
  'digital-hygiene': 'Trier les situations à risque (hygiène numérique)',
}

const LAB_MAP: Record<string, LazyExoticComponent<ComponentType>> = {
  'digital-hygiene': named(() => import('./DigitalHygieneLab'), 'DigitalHygieneLab'),
}

export function LabRenderer({ labId }: { labId: string }) {
  const Comp = LAB_MAP[labId]
  const frame = useRef<HTMLDivElement>(null)
  if (!Comp) {
    return (
      <p className="text-sm text-amber-300">
        Ce lab est réservé à la version complète de CyberLab.
      </p>
    )
  }
  return (
    <div ref={frame} className="lab-frame glass rounded-2xl p-5 relative">
      <div className="flex justify-end -mt-2 -mr-2 mb-1">
        <FullscreenButton target={frame} testId="lab-fullscreen-toggle" showLabel />
      </div>
      <Suspense fallback={<p className="text-sm text-slate-400">Chargement du lab…</p>}>
        <Comp />
      </Suspense>
    </div>
  )
}
