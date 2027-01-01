/** localStorage versionné, validé à la lecture, qui ne lève jamais. */
export function creerStockage<T>(
  cle: string,
  version: number,
  valider: (valeur: unknown) => valeur is T,
  defaut: T,
) {
  const nom = `${cle}:v${version}`
  return {
    lire(): T {
      try {
        const brut = localStorage.getItem(nom)
        if (brut === null) return defaut
        const valeur: unknown = JSON.parse(brut)
        return valider(valeur) ? valeur : defaut
      } catch {
        return defaut
      }
    },
    /** `false` si le stockage est plein ou inaccessible : le dire à l'utilisateur. */
    ecrire(valeur: T): boolean {
      try {
        localStorage.setItem(nom, JSON.stringify(valeur))
        return true
      } catch {
        return false
      }
    },
  }
}
