import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Home from "./Pages/Home";
import PrivateRoute from "./Routes/PrivateRoute";
import { AuthProvider } from "./Context/AuthContext";
import { FilesProvider } from "./Context/FilesContext";

function App() {
  return (
    <AuthProvider>
      <FilesProvider>
        <BrowserRouter>
          <Routes>

            {/* 👇 REDIRECCIÓN INICIAL */}
            <Route path="/" element={<Navigate to="/login" />} />

            {/* públicas */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* privada */}
            <Route
              path="/home"
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              }
            />

          </Routes>
        </BrowserRouter>
      </FilesProvider>
    </AuthProvider>
  );
}

export default App;