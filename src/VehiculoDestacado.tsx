import { useEffect, useState } from "react"
import type { Vehiculo } from "./VehiculosDisponibles"

export function VehiculoDestacado() {

  const vehiculos: Vehiculo[] = [
    { nombre: "Moto", placa: "AAA111" },
    { nombre: "Carro", placa: "BBB222" },
    { nombre: "Bus", placa: "CCC333" },
    { nombre: "Carro", placa: "DDD444" },
    { nombre: "Moto", placa: "EEE555" }
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % vehiculos.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div>
      <h2>Vehículo Destacado</h2>
      <p>{vehiculos[index].nombre} - {vehiculos[index].placa}</p>
    </div>
  )
}
