import { useState } from "react"
import { DoubleList, NodoDoble } from "./DoubleList"

function Navegador() {

  const lista = new DoubleList<string>()
  lista.append("Página 1")
  lista.append("Página 2")
  lista.append("Página 3")
  lista.append("Página 4")
  lista.append("Página 5")
  lista.append("Página 6")
  const [actual, setActual] = useState<NodoDoble<string> | null>(lista.cabeza)

  const atras = () => {
    if (actual?.anterior) {
      setActual(actual.anterior)
    }
  }

  const adelante = () => {
    if (actual?.siguiente) {
      setActual(actual.siguiente)
    }
  }

  return (
  <div className="card">  
    <h2> Navegador</h2>
    <p>{actual?.valor}</p>

    <button onClick={atras}>Atrás</button>
    <button onClick={adelante}>Adelante</button>
  </div>
)
}

export default Navegador