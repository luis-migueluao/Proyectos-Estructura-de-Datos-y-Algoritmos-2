// Nodo simple
export class Nodo<T> {
  valor: T
  siguiente: Nodo<T> | null

  constructor(valor: T) {
    this.valor = valor
    this.siguiente = null
  }
}

export class LinketList<T> {
  cabeza: Nodo<T> | null
  cola: Nodo<T> | null
  longitud: number

  constructor() {
    this.cabeza = null
    this.cola = null
    this.longitud = 0
  }

  // append
  append(valor: T) {
    const nuevoNodo = new Nodo(valor)

    if (!this.cabeza) {
      this.cabeza = nuevoNodo
      this.cola = nuevoNodo
    } else {
      this.cola!.siguiente = nuevoNodo
      this.cola = nuevoNodo
    }

    this.longitud++
  }

  // peek (devuelve cabeza)
  peek(): Nodo<T> | null {
    return this.cabeza
  }

  // size
  size(): number {
    return this.longitud
  }

  // remove (remueve por valor)
  remove(valor: T) {
    if (!this.cabeza) return

    if (this.cabeza.valor === valor) {
      this.cabeza = this.cabeza.siguiente
      this.longitud--
      return
    }

    let actual = this.cabeza

    while (actual.siguiente) {
      if (actual.siguiente.valor === valor) {
        actual.siguiente = actual.siguiente.siguiente
        this.longitud--
        return
      }
      actual = actual.siguiente
    }
  }

  // print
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