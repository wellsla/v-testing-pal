/** Formato aceito por `<pipe-select>`: rótulo visível e valor emitido. */
export interface SelectOptionInterface<T extends string = string> {
    label: string
    value: T
}
