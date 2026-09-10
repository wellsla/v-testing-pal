/** Envelope de coleção da API: a lista vem em `data`, a paginação em `meta`. */
export interface CollectionResponseInterface<T> {
    data: T
    meta?: {
        total: number
        current_page: number
        per_page: number
    }
}
