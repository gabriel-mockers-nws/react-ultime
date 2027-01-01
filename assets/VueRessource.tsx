import type { ReactNode } from 'react'
import type { Ressource } from './useRessource'

type Props<T> = {
  etat: Ressource<T[]>
  reessayer: () => void
  vide: ReactNode
  children: (elements: T[]) => ReactNode
}

/** Les quatre états d'un écran de données : chargement, erreur, vide, contenu. */
export function VueRessource<T>({ etat, reessayer, vide, children }: Props<T>) {
  if (etat.statut === 'chargement') return <p role="status">Chargement…</p>
  if (etat.statut === 'erreur') {
    return (
      <div role="alert">
        <p>Le chargement a échoué.</p>
        <button type="button" onClick={reessayer}>
          Réessayer
        </button>
      </div>
    )
  }
  return etat.donnees.length === 0 ? vide : children(etat.donnees)
}
