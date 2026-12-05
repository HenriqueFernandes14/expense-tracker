export type Categoria =
  | 'alimento'
  | 'transporte'
  | 'laser'
  | 'saude'
  | 'outros'

export interface Despesa {
  id: string
  titulo: string
  valor: number
  categoria: Categoria
}
