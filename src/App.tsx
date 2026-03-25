import { BrowserRouter, Routes, Route } from "react-router-dom"
import Login from "./pages/Login"
import Home from "./pages/Home"
import StackPage from "./pages/Stack/StackPage"
import QueuePage from "./pages/Queue/QueuePage"
import PrivateRoute from "./routes/PrivateRoute"
import { AuthProvider } from "./context/AuthContext"

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>

        <Routes>

          <Route path="/" element={<Login />} />

          <Route
            path="/home"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />

          <Route
            path="/stack"
            element={

               <PrivateRoute>
                <StackPage />
              </PrivateRoute>
              
            }
          />

          <Route
            path="/queue"
            element={
              <PrivateRoute>
                <QueuePage />
              </PrivateRoute>
            }
          />

        </Routes>

      </BrowserRouter>
    </AuthProvider>
  )
}

export default App