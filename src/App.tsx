import { useState } from "react"
import Canciones from "./Canciones"
import Navegador from "./Navegador"
import "./App.css"

function App() {

  const [pagina, setPagina] = useState<"canciones" | "navegador">("canciones")

  return (
    <div className="contenedor">
      <h1>Challenge 03 - Listas</h1>

      <button onClick={() => setPagina("canciones")}>
        Canciones
      </button>

      <button onClick={() => setPagina("navegador")}>
        Navegador
      </button>

      {pagina === "canciones" && <Canciones />}
      {pagina === "navegador" && <Navegador />}
    </div>
  )
}

export default App