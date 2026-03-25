import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import { useState } from "react"
import { Queue } from "./Queue"
import type { Person } from "./Person"

const queue = new Queue<Person>()
 
function QueuePage() {

  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
const [people, setPeople] = useState<Person[]>([])

  const [person, setPerson] = useState({
    name: "",
    amount: 0
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPerson({
      ...person,
      [e.target.name]: e.target.name === "amount"
        ? Number(e.target.value)
        : e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!person.name || person.amount <= 0) {
      alert("Los campos son requeridos y el monto debe ser mayor a 0")
      return
    }

    const newPerson: Person = {
      ...person,
      arrivalDate: new Date()
    }

    queue.enqueue(newPerson)
    setPeople(queue.print())

    setPerson({
      name: "",
      amount: 0
    })
  }

  const handleDequeue = () => {
    if (queue.isEmpty()) {
      alert("La cola está vacía")
      return
    }

    const removed = queue.dequeue()
    alert("Atendido: " + removed?.name)

    setPeople(queue.print())
  }

  const handlePeek = () => {
    if (queue.isEmpty()) {
      alert("La cola está vacía")
      return
    }

    const first = queue.peek()
    alert("Turno actual: " + first?.name)
  }

  const handleSize = () => {
    alert("Personas en cola: " + queue.size())
  }

  const handleIsEmpty = () => {
    alert(queue.isEmpty() ? "La cola está vacía" : "Hay personas en la cola")
  }


  const loadMockData = () => {
    const mock: Person[] = [
      { name: "Juan", amount: 100, arrivalDate: new Date() },
      { name: "Ana", amount: 200, arrivalDate: new Date() },
      { name: "Carlos", amount: 300, arrivalDate: new Date() }
    ]

    mock.forEach(p => queue.enqueue(p))
    setPeople(queue.print())
  }
  return (
    <div>

      <p>Usuario: {user}</p>

      <button onClick={() => navigate("/home")}>Volver</button>
      <button onClick={logout}>Logout</button>

      <h1>ATM (Queue)</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={person.name}
          onChange={handleChange}
        />

        <input
          name="amount"
          type="number"
          placeholder="Amount"
          value={person.amount}
          onChange={handleChange}
        />

        <button type="submit">Ingresar a la cola (enqueue)</button>
      </form>

      <br />

      <button onClick={handleDequeue}>Atender Primero(Dequeue)</button>
      <button onClick={handlePeek}>Turno Actual (Peek)</button>
      <button onClick={handleSize}>Tamaño de la fila (size)</button>
      <button onClick={handleIsEmpty}>¿Está vacía? (Is Empty?)</button>
      <button onClick={loadMockData}>Datos de Prueba</button>


      <h2>COLA DE PERSONAS EN EL ATM</h2>

      {people.map((p, index) => (
        <div key={index}>
          <p>Name: {p.name}</p>
          <p>Amount: {p.amount}</p>
          <p>Date: {p.arrivalDate.toLocaleString()}</p>
          <hr />
        </div>
      ))}

    </div>
  )
}

export default QueuePage

