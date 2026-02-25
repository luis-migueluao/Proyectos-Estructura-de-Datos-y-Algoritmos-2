export class NodoDoble<T> {
  valor: T
  siguiente: NodoDoble<T> | null
  anterior: NodoDoble<T> | null

  constructor(valor: T) {
    this.valor = valor
    this.siguiente = null
    this.anterior = null
  }
}

export class DoubleList<T> {
  cabeza: NodoDoble<T> | null
  cola: NodoDoble<T> | null
  longitud: number

  constructor() {
    this.cabeza = null
    this.cola = null
    this.longitud = 0
  }

  append(valor: T) {
    const nuevoNodo = new NodoDoble(valor)

    if (!this.cabeza) {
      this.cabeza = nuevoNodo
      this.cola = nuevoNodo
    } else {
      nuevoNodo.anterior = this.cola
      this.cola!.siguiente = nuevoNodo
      this.cola = nuevoNodo
    }

    this.longitud++
  }

  size(): number {
    return this.longitud
  }

  print(): T[] {
    let actual = this.cabeza
    const valores: T[] = []

    while (actual) {
      valores.push(actual.valor)
      actual = actual.siguiente
    }

    return valores
  }
}