export type Ligne<T> = { noeud: T; niveau: number; parent: T | null }

/**
 * Met un arbre venu des données à plat, dans l'ordre de lecture. Itératif : une
 * profondeur quelconque ne peut pas déborder la pile. La liste obtenue se
 * pagine ; plafonner le retrait visuel avec `niveau`.
 */
export function aplatir<T>(racines: readonly T[], enfants: (noeud: T) => readonly T[]): Ligne<T>[] {
  const lignes: Ligne<T>[] = []
  const pile: Ligne<T>[] = []
  const empiler = (noeuds: readonly T[], niveau: number, parent: T | null) => {
    for (let i = noeuds.length - 1; i >= 0; i--) pile.push({ noeud: noeuds[i]!, niveau, parent })
  }
  empiler(racines, 0, null)
  for (let ligne = pile.pop(); ligne; ligne = pile.pop()) {
    lignes.push(ligne)
    empiler(enfants(ligne.noeud), ligne.niveau + 1, ligne.noeud)
  }
  return lignes
}
