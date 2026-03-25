import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"

function Home() {

    const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()

  return (
    <div>

      <h1>Home</h1>

      <p>Usuario: {user}</p>

      <button onClick={logout}>Logout</button>

      <hr />

      <h3>Ir a:</h3>

      <button onClick={() => navigate("/stack")}>
        Librería (Stack)
      </button>

      <button onClick={() => navigate("/queue")}>
        ATM (Queue)
      </button>

    </div>
  )
}

export default Home