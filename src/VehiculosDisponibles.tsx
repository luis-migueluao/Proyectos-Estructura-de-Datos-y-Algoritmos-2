import { useState } from "react"

export interface Vehiculo {
  nombre: string
  placa: string
}

class Nodo {
  valor: Vehiculo
  siguiente: Nodo | null = null

  constructor(valor: Vehiculo) {
    this.valor = valor
  }
}

class ListaEnlazada {
  cabeza: Nodo | null = null

  insertar(vehiculo: Vehiculo) {
    const nuevo = new Nodo(vehiculo)

    if (!this.cabeza) {
      this.cabeza = nuevo
      return
    }

    let actual = this.cabeza
    while (actual.siguiente) {
      actual = actual.siguiente
    }

    actual.siguiente = nuevo
  }

  eliminarPrimero(): Vehiculo | null {
    if (!this.cabeza) return null

    const eliminado = this.cabeza.valor
    this.cabeza = this.cabeza.siguiente
    return eliminado
  }

  recorrer(): Vehiculo[] {
    const lista: Vehiculo[] = []
    let actual = this.cabeza

    while (actual) {
      lista.push(actual.valor)
      actual = actual.siguiente
    }

    return lista
  }
}

interface Props {
  onAlquilar: (vehiculo: Vehiculo) => void
}

export function VehiculosDisponibles({ onAlquilar }: Props) {

  const [lista] = useState(() => {
    const nuevaLista = new ListaEnlazada()
    nuevaLista.insertar({ nombre: "Moto", placa: "AAA111" })
    nuevaLista.insertar({ nombre: "Carro", placa: "BBB222" })
    nuevaLista.insertar({ nombre: "Bus", placa: "CCC333" })
    nuevaLista.insertar({ nombre: "Carro", placa: "DDD444" })
    nuevaLista.insertar({ nombre: "Moto", placa: "EEE555" })
    return nuevaLista
  })

  const [vehiculos, setVehiculos] = useState<Vehiculo[]>(lista.recorrer())

  const alquilar = () => {
    const eliminado = lista.eliminarPrimero()

    if (eliminado) {
      onAlquilar(eliminado)
      setVehiculos(lista.recorrer())
    }
  }

  return (
    <div>
      <h2>Vehículos Disponibles (Lista Enlazada)</h2>

      {vehiculos.length === 0 ? (
        <p>No hay vehículos disponibles</p>
      ) : (
        vehiculos.map((v, index) => (
          <div key={index}>
            {v.nombre} - {v.placa}
          </div>
        ))
      )}

      <button onClick={alquilar} disabled={vehiculos.length === 0}>
        Alquilar Primer Vehículo
      </button>
    </div>
  )
}
