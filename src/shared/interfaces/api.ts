/** Envelope de coleção da API do PipeRun, reproduzido aqui para treinar o mesmo shape. */
export interface CollectionResponseInterface<T> {
    data: T
    meta?: {
        total: number
        current_page: number
        per_page: number
    }
}
