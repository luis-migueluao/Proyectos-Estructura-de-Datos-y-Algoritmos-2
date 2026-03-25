import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../../context/AuthContext"
import { useState } from "react"
import { Stack } from "./Stack"
import type { Book } from "./Book"

const stack = new Stack<Book>()

function StackPage() {

  const { user, logout } = useContext(AuthContext)
  const navigate = useNavigate()
  const [books, setBooks] = useState<Book[]>([])

  const [book, setBook] = useState<Book>({
    name: "",
    isbn: "",
    author: "",
    editorial: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
    if (
        book.name.trim() === "" ||
        book.isbn.trim() === "" ||
        book.author.trim() === "" ||
        book.editorial.trim() === ""
      ) {
        alert("Los Datos son Requeridos")
        return
      }

      stack.push(book)
      setBooks(stack.print())

      setBook({
        name: "",
        isbn: "",
        author: "",
        editorial: ""
      })
    }

const handlePop = () => {

  if (stack.isEmpty()) {
    alert("La pila está vacía")
    return
  }

  stack.pop()
  setBooks(stack.print())
}

  const handlePeek = () => {
    const top = stack.peek()

    if (top) {
      alert("Libro Top: " + top.name)
    } else {
      alert("La pila está vacía")
    }
  }

  const handleSize = () => {
    alert("Tamaño de la pila: " + stack.size())
  }

  const handleIsEmpty = () => {
    alert(stack.isEmpty() ? "La pila está vacía" : "La pila tiene libros")
  }

  return (
    <div>

      <p>Usuario: {user}</p>

      <button onClick={() => navigate("/home")}>Volver</button>
      <button onClick={logout}>Logout</button>

      <h1>Librería (Stack)</h1>

      <form onSubmit={handleSubmit}>

        <input
          name="name"
          placeholder="Name"
          value={book.name}
          onChange={handleChange}
        />

        <input
          name="isbn"
          placeholder="ISBN"
          value={book.isbn}
          onChange={handleChange}
        />

        <input
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
        />

        <input
          name="editorial"
          placeholder="Editorial"
          value={book.editorial}
          onChange={handleChange}
        />

        <button type="submit">Poner Libro (Push)</button>

      </form>

      <br />

      <button onClick={handlePop}>Tomar Libro (Pop)</button>
      <button onClick={handlePeek}>Ver Libro Top (Peek)</button>
      <button onClick={handleSize}>Tamaño de la Pila (Size)</button>
      <button onClick={handleIsEmpty}>¿Está Vacía? (IsEmpty)</button>

      <h2>PILA DE LIBROS</h2>

      {[...books].reverse().map((book, index) => (
        <div key={index}>
          <p>Name: {book.name}</p>
          <p>ISBN: {book.isbn}</p>
          <p>Author: {book.author}</p>
          <p>Editorial: {book.editorial}</p>
          <hr />
        </div>
      ))}


    </div>
  )
}

export default StackPage