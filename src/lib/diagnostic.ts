import type { DiagnosticResult, LevelNumber } from '../types'

export interface DiagnosticQuestion {
  id: string
  level: LevelNumber
  domain: string
  prompt: string
  choices: string[]
  correctIndex: number
  explanation: string
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'diag-1',
    level: 1,
    domain: 'Culture numérique',
    prompt: 'Vous recevez une pièce jointe nommée « facture_2026.pdf.exe ». Que signifie réellement ce nom de fichier ?',
    choices: [
      'C’est un document PDF compressé sans danger',
      'C’est un programme exécutable déguisé en fichier PDF grâce à une double extension',
      'C’est un fichier image réservé à macOS',
      'C’est une archive chiffrée automatiquement par le navigateur',
    ],
    correctIndex: 1,
    explanation:
      'Le système utilise la dernière extension (.exe) pour déterminer le type réel du fichier : il s’agit d’un exécutable potentiellement malveillant.',
  },
  {
    id: 'diag-2',
    level: 1,
    domain: 'Internet et protocoles',
    prompt: 'Quel protocole traduit un nom de domaine comme « exemple.fr » en adresse IP numérique ?',
    choices: ['DHCP', 'DNS', 'FTP', 'SMTP'],
    correctIndex: 1,
    explanation: 'DNS (Domain Name System) joue le rôle d’annuaire d’Internet en reliant les noms de domaine aux adresses IP.',
  },
  {
    id: 'diag-3',
    level: 2,
    domain: 'Systèmes d’exploitation',
    prompt: 'Sous Linux/macOS, que signifie la permission « chmod 600 cle_privee.pem » ?',
    choices: [
      'Tout le monde peut lire et exécuter le fichier',
      'Seul le propriétaire peut lire et écrire le fichier ; aucun accès pour le groupe ni les autres',
      'Le fichier est supprimé après 600 secondes',
      'Le fichier devient exécutable en tant qu’administrateur',
    ],
    correctIndex: 1,
    explanation: '6 = lecture (4) + écriture (2) pour le propriétaire ; 0 et 0 retirent tout droit au groupe et aux autres utilisateurs.',
  },
  {
    id: 'diag-4',
    level: 2,
    domain: 'Lab personnel et réseau',
    prompt: 'Pour analyser un échantillon suspect dans une machine virtuelle sans risquer de contaminer votre réseau domestique, quel mode réseau choisir ?',
    choices: [
      'Accès par pont (Bridged) directement sur le Wi-Fi de la maison',
      'Réseau interne isolé ou Host-Only sans accès direct à Internet',
      'Désactiver le pare-feu de l’ordinateur hôte',
      'Partager tous les dossiers de l’hôte en écriture avec la VM',
    ],
    correctIndex: 1,
    explanation: 'Un réseau isolé (interne ou Host-Only) coupe la communication avec le réseau réel et empêche toute propagation accidentelle.',
  },
  {
    id: 'diag-5',
    level: 3,
    domain: 'Chiffrement',
    prompt: 'Quelle est la différence fondamentale entre un chiffrement (comme AES-GCM) et un hachage (comme SHA-256) ?',
    choices: [
      'Le hachage est réversible avec une clé, le chiffrement ne l’est pas',
      'Le chiffrement est réversible avec la bonne clé, tandis que le hachage est une empreinte à sens unique',
      'AES-GCM sert uniquement aux mots de passe',
      'Il n’y a aucune différence, les deux termes sont synonymes',
    ],
    correctIndex: 1,
    explanation: 'Un algorithme de chiffrement permet de retrouver le message clair avec la clé ; une fonction de hachage produit une empreinte non réversible.',
  },
  {
    id: 'diag-6',
    level: 3,
    domain: 'Défense et phishing',
    prompt: 'Quelle combinaison illustre le mieux la « défense en profondeur » pour protéger un compte sensible ?',
    choices: [
      'Un mot de passe court mais changé chaque semaine',
      'Un gestionnaire de mots de passe, un mot de passe long unique, une MFA et des alertes de connexion',
      'Cacher l’adresse de la page de connexion dans les favoris',
      'Utiliser le même mot de passe complexe sur tous les sites',
    ],
    correctIndex: 1,
    explanation: 'Empiler plusieurs couches indépendantes (mot de passe unique, MFA, surveillance) limite l’impact si une couche cède.',
  },
  {
    id: 'diag-7',
    level: 4,
    domain: 'Malware et MITM',
    prompt: 'Lors d’une interception de type Man-in-the-Middle sur un réseau local, quelle protection empêche l’attaquant de lire le contenu d’une page web ?',
    choices: [
      'Utiliser HTTP sur le port 80',
      'TLS/HTTPS avec vérification stricte du certificat du site',
      'Vider le cache du navigateur avant de se connecter',
      'Changer son adresse IP locale manuellement',
    ],
    correctIndex: 1,
    explanation: 'HTTPS (TLS) chiffre les échanges de bout en bout et authentifie le site grâce à un certificat signé par une autorité reconnue.',
  },
  {
    id: 'diag-8',
    level: 4,
    domain: 'DDoS et résilience',
    prompt: 'Pourquoi un SYN flood peut-il rendre un service indisponible ?',
    choices: [
      'Il chiffre la base de données du site',
      'Il sature la table des connexions TCP semi-ouvertes en n’envoyant jamais le paquet ACK final',
      'Il vole automatiquement les cookies de session',
      'Il modifie les enregistrements DNS publics',
    ],
    correctIndex: 1,
    explanation: 'Chaque paquet SYN alloue de la mémoire dans la file d’attente TCP ; sans ACK final (et sans SYN cookies), la file déborde.',
  },
  {
    id: 'diag-9',
    level: 5,
    domain: 'Injection SQL (UNION)',
    prompt: 'Dans une injection SQL de type UNION SELECT, pourquoi utilise-t-on souvent « ORDER BY N » avant d’injecter UNION ?',
    choices: [
      'Pour accélérer le tri alphabétique des résultats',
      'Pour déterminer le nombre exact de colonnes de la requête d’origine, indispensable à UNION',
      'Pour créer un nouvel utilisateur administrateur',
      'Pour désactiver le chiffrement de la base de données',
    ],
    correctIndex: 1,
    explanation: 'UNION exige que les deux SELECT retournent exactement le même nombre de colonnes ; ORDER BY N échoue dès que N dépasse ce nombre.',
  },
  {
    id: 'diag-10',
    level: 5,
    domain: 'Défense applicative SQL',
    prompt: 'Quelle est la parade la plus fiable contre toutes les formes d’injection SQL (classique, UNION, JOIN, Blind) ?',
    choices: [
      'Filtrer uniquement le mot-clé OR dans les formulaires',
      'Utiliser des requêtes paramétrées (prepared statements) qui séparent strictement le code SQL des données',
      'Limiter les champs texte à 32 caractères',
      'Masquer les messages d’erreur SQL sans changer la requête',
    ],
    correctIndex: 1,
    explanation: 'Avec des requêtes paramétrées, les entrées utilisateur sont liées comme simples valeurs de données et ne peuvent jamais modifier la structure SQL.',
  },
]

export function evaluateDiagnostic(answers: Record<string, number>): DiagnosticResult {
  const total = DIAGNOSTIC_QUESTIONS.length
  let score = 0
  const levelCorrect: Record<LevelNumber, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
  const domainScores: Record<string, { score: number; total: number }> = {}

  for (const q of DIAGNOSTIC_QUESTIONS) {
    const cur = domainScores[q.domain] ?? { score: 0, total: 0 }
    cur.total += 1
    const chosen = answers[q.id]
    if (chosen === q.correctIndex) {
      score += 1
      levelCorrect[q.level] += 1
      cur.score += 1
    }
    domainScores[q.domain] = cur
  }

  let placedLevel: LevelNumber = 1
  let cumulative = 0
  for (const lvl of [2, 3, 4, 5] as LevelNumber[]) {
    const prev = (lvl - 1) as LevelNumber
    cumulative += levelCorrect[prev]
    const prevQuestions = prev * 2
    const minRequired = Math.ceil(prevQuestions * 0.6)
    if (levelCorrect[prev] >= 1 && cumulative >= minRequired) {
      placedLevel = lvl
    } else {
      break
    }
  }

  const strengths: string[] = []
  const weaknesses: string[] = []
  for (const [domain, rec] of Object.entries(domainScores)) {
    const pct = rec.total > 0 ? Math.round((rec.score / rec.total) * 100) : 0
    if (pct >= 80) strengths.push(domain)
    else weaknesses.push(domain)
  }

  return {
    completedAt: new Date().toISOString(),
    placedLevel,
    score,
    total,
    domainScores,
    strengths,
    weaknesses,
  }
}

export function createBeginnerDiagnostic(): DiagnosticResult {
  const domainScores: Record<string, { score: number; total: number }> = {}
  for (const q of DIAGNOSTIC_QUESTIONS) {
    const cur = domainScores[q.domain] ?? { score: 0, total: 0 }
    cur.total += 1
    domainScores[q.domain] = cur
  }
  return {
    completedAt: new Date().toISOString(),
    placedLevel: 1,
    score: 0,
    total: DIAGNOSTIC_QUESTIONS.length,
    domainScores,
    strengths: [],
    weaknesses: Object.keys(domainScores),
  }
}
