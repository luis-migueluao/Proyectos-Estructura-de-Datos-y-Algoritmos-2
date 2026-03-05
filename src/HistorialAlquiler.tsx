import { useEffect, useState } from "react"
import type { Vehiculo } from "./VehiculosDisponibles"

interface Alquiler {
  id: number
  vehiculo: Vehiculo
}

class NodoDoble {
  valor: Alquiler
  siguiente: NodoDoble | null = null
  anterior: NodoDoble | null = null

  constructor(valor: Alquiler) {
    this.valor = valor
  }
}

class ListaDoble {
  cabeza: NodoDoble | null = null
  cola: NodoDoble | null = null
  actual: NodoDoble | null = null

  insertar(alquiler: Alquiler) {
    const nuevo = new NodoDoble(alquiler)

    if (!this.cabeza) {
      this.cabeza = this.cola = this.actual = nuevo
      return
    }

    nuevo.anterior = this.cola
    this.cola!.siguiente = nuevo
    this.cola = nuevo
  }

  siguiente(): Alquiler | null {
    if (!this.actual || !this.actual.siguiente) return null
    this.actual = this.actual.siguiente
    return this.actual.valor
  }

  anterior(): Alquiler | null {
    if (!this.actual || !this.actual.anterior) return null
    this.actual = this.actual.anterior
    return this.actual.valor
  }

  obtenerActual(): Alquiler | null {
    return this.actual?.valor || null
  }
}

interface Props {
  nuevoAlquiler: Vehiculo | null
}

export function HistorialAlquiler({ nuevoAlquiler }: Props) {

  const [lista] = useState(new ListaDoble())
  const [actual, setActual] = useState<Alquiler | null>(null)

  useEffect(() => {
    if (nuevoAlquiler) {
      const alquiler: Alquiler = {
        id: Date.now(),
        vehiculo: nuevoAlquiler
      }

      lista.insertar(alquiler)
      setActual(lista.obtenerActual())
    }
  }, [nuevoAlquiler, lista])

  const siguiente = () => {
    const sig = lista.siguiente()
    if (sig) setActual(sig)
  }

  const anterior = () => {
    const ant = lista.anterior()
    if (ant) setActual(ant)
  }

  return (
    <div>
      <h2>Historial de Alquileres </h2>

      {actual ? (
        <div>
          {actual.vehiculo.nombre} - {actual.vehiculo.placa}
        </div>
      ) : (
        <p>No hay alquileres aún</p>
      )}

      <button onClick={anterior}>Anterior</button>
      <button onClick={siguiente}>Siguiente</button>
    </div>
  )
}
