import { useState } from "react"
import type { Vehiculo } from "./VehiculosDisponibles"
import { VehiculosDisponibles, } from "./VehiculosDisponibles"
import { VehiculoDestacado } from "./VehiculoDestacado"
import { Inversionistas } from "./Inversionistas"
import { HistorialAlquiler } from "./HistorialAlquiler"

function App() {

  const [ultimoAlquiler, setUltimoAlquiler] = useState<Vehiculo | null>(null)

  const manejarAlquiler = (vehiculo: Vehiculo) => {
    setUltimoAlquiler(vehiculo)
  }

  return (
    <div>
      <h2>Parcial 1 - LUIS MIGUEL CRUZ MALDONADO</h2>
      <h2>Empresa De Movilidad Urbana</h2>

      <VehiculoDestacado />

      <VehiculosDisponibles onAlquilar={manejarAlquiler} />

      <HistorialAlquiler nuevoAlquiler={ultimoAlquiler} />

      <Inversionistas />
    </div>
  )
}

export default App
