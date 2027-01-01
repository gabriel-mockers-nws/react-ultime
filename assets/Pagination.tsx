import { useState, type ReactNode } from 'react'

type Props<T> = {
  nom: string
  elements: T[]
  parPage?: number
  children: (visibles: T[]) => ReactNode
}

/** Ne monte jamais plus de `parPage` éléments. Changer de liste : changer de `key`. */
export function Pagination<T>({ nom, elements, parPage = 100, children }: Props<T>) {
  const [demandee, setPage] = useState(0)
  const pages = Math.max(1, Math.ceil(elements.length / parPage))
  const page = Math.min(demandee, pages - 1)

  return (
    <>
      {children(elements.slice(page * parPage, (page + 1) * parPage))}
      {pages > 1 && (
        <nav aria-label={`Pages : ${nom}`}>
          <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)}>
            Précédent
          </button>
          <span role="status">
            Page {page + 1} sur {pages}
          </span>
          <button type="button" disabled={page === pages - 1} onClick={() => setPage(page + 1)}>
            Suivant
          </button>
        </nav>
      )}
    </>
  )
}
