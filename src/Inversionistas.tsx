import { useEffect, useState } from "react"

interface Inversionista {
  nombre: string
}

class Nodo {
  valor: Inversionista
  siguiente: Nodo | null = null
  anterior: Nodo | null = null

  constructor(valor: Inversionista) {
    this.valor = valor
  }
}

class ListaC {
  cabeza: Nodo | null = null
  actual: Nodo | null = null

  insertar(inv: Inversionista) {
    const nuevo = new Nodo(inv)

    if (!this.cabeza) {
      this.cabeza = nuevo
      nuevo.siguiente = nuevo
      nuevo.anterior = nuevo
      this.actual = nuevo
      return
    }

    const cola = this.cabeza.anterior!

    cola.siguiente = nuevo
    nuevo.anterior = cola
    nuevo.siguiente = this.cabeza
    this.cabeza.anterior = nuevo
  }

  siguiente(): Inversionista | null {
    if (!this.actual) return null
    this.actual = this.actual.siguiente
    return this.actual?.valor || null
  }

  anterior(): Inversionista | null {
    if (!this.actual) return null
    this.actual = this.actual.anterior
    return this.actual?.valor || null
  }

  obtenerActual(): Inversionista | null {
    return this.actual?.valor || null
  }
}

export function Inversionistas() {

  const [lista] = useState(new ListaC())
  const [actual, setActual] = useState<Inversionista | null>(null)

  useEffect(() => {
    lista.insertar({ nombre: "BMW"})
    lista.insertar({ nombre: "AKT"})
    lista.insertar({ nombre: "AUDI"})
    lista.insertar({ nombre: "CHEVROLET"})
    setActual(lista.obtenerActual())
  }, [lista])

  const siguiente = () => {
    const inv = lista.siguiente()
    if (inv) setActual(inv)
  }

  const anterior = () => {
    const inv = lista.anterior()
    if (inv) setActual(inv)
  }

  return (
    <div>
      <h2>Inversionistas Activos
      </h2>

      {actual && <h3>{actual.nombre}</h3>}

      <button onClick={anterior}> Anterior</button>
      <button onClick={siguiente}>Siguiente </button>
    </div>
  )
}
