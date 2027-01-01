/**
 * Cœur d'une action serveur Next.js, testable sans framework.
 * Le fichier 'use server' exporte une fonction qui ne reçoit que le FormData
 * et passe ici les dépendances importées côté serveur : un export de ce fichier
 * est appelable par n'importe qui, avec les arguments de son choix.
 */
export type Resultat = { ok: true } | { ok: false; raison: 'session' | 'entree' | 'introuvable' }

export type Dependances = {
  session: () => Promise<{ utilisateurId: string } | null>
  proprietaire: (ticketId: string) => Promise<string | null>
  renommer: (ticketId: string, titre: string) => Promise<void>
}

export async function renommerTicket(deps: Dependances, formulaire: FormData): Promise<Resultat> {
  const session = await deps.session()
  if (!session) return { ok: false, raison: 'session' }

  const id = formulaire.get('id')
  const titre = formulaire.get('titre')
  if (typeof id !== 'string' || typeof titre !== 'string') return { ok: false, raison: 'entree' }
  const propre = titre.trim()
  if (propre.length === 0 || propre.length > 120) return { ok: false, raison: 'entree' }

  // Même réponse pour « absent » et « pas à vous » : rien ne fuit.
  if ((await deps.proprietaire(id)) !== session.utilisateurId) {
    return { ok: false, raison: 'introuvable' }
  }
  await deps.renommer(id, propre)
  return { ok: true }
}
