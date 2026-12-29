import { PaywallGate } from '../components/PaywallGate'
import { LICENSE_TYPE_LABEL, PRICE_LABEL } from '../config/pricing'

export function LoginPage() {
  return (
    <div className="py-4 space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Accès complet CyberLab
        </h1>
        <p className="text-sm text-slate-400">
          {PRICE_LABEL} · {LICENSE_TYPE_LABEL}
        </p>
      </div>
      <PaywallGate
        title="Connexion & déblocage de la licence"
        description="Les comptes utilisateurs et le paiement unique par carte bancaire (Stripe) arrivent très bientôt. Dès l’ouverture, vous pourrez créer un compte et débloquer l’ensemble des 13 modules, 46 leçons, 24 labs et 13 quiz."
      />
    </div>
  )
}
