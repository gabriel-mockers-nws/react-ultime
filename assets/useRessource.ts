import { useCallback, useEffect, useState } from 'react'

export type Ressource<T> =
  | { statut: 'chargement' }
  | { statut: 'erreur'; erreur: Error }
  | { statut: 'ok'; donnees: T }

/**
 * Chargement côté client sans bibliothèque. Si SWR ou TanStack Query est
 * installé, ou si le framework charge côté serveur, utiliser celui-là.
 * `charger` doit être stable (défini hors du composant ou mémoïsé).
 */
export function useRessource<T>(
  cle: string,
  charger: (cle: string, signal: AbortSignal) => Promise<T>,
) {
  const [essai, setEssai] = useState(0)
  const demande = `${cle}#${essai}`
  const [resultat, setResultat] = useState<{ demande: string; etat: Ressource<T> } | null>(null)

  // Nouvelle demande : oublier le résultat précédent, sinon il réapparaît quand
  // on revient à une ancienne clé avant la fin du chargement.
  const [demandeVue, setDemandeVue] = useState(demande)
  if (demandeVue !== demande) {
    setDemandeVue(demande)
    setResultat(null)
  }

  useEffect(() => {
    const abandon = new AbortController()
    charger(cle, abandon.signal).then(
      (donnees) => {
        if (!abandon.signal.aborted) setResultat({ demande, etat: { statut: 'ok', donnees } })
      },
      (cause: unknown) => {
        if (abandon.signal.aborted) return
        const erreur = cause instanceof Error ? cause : new Error(String(cause))
        setResultat({ demande, etat: { statut: 'erreur', erreur } })
      },
    )
    return () => abandon.abort()
  }, [cle, demande, charger])

  // Dérivé au rendu : un résultat d'une autre clé n'est jamais affiché.
  const etat: Ressource<T> =
    resultat?.demande === demande ? resultat.etat : { statut: 'chargement' }
  const reessayer = useCallback(() => setEssai((n) => n + 1), [])
  return { etat, reessayer }
}
