import { useState } from "react"
import { LinketList, Nodo } from "./LinketList"

function Canciones() {

  const lista = new LinketList<string>()
  lista.append("Canción 1")
  lista.append("Canción 2")
  lista.append("Canción 3")
  lista.append("Canción 4")
  lista.append("Canción 5")
  lista.append("Canción 6")

  const [actual, setActual] = useState<Nodo<string> | null>(lista.peek())

  const siguiente = () => {
    if (actual?.siguiente) {
      setActual(actual.siguiente)
    }
  }

    return (
  <div className="card"> 
    <h2>Reproductor</h2>
    <p>{actual?.valor}</p>
    <button onClick={siguiente}>Siguiente</button>
  </div>
)
}

export default Canciones