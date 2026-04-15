import { BrowserRouter, Routes, Route } from "react-router-dom"
import Sidebar from "./components/Sidebar"

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", flex: 1 }}>
          <Routes>
            <Route path="/profile" element={<h1>Profile</h1>} />
            <Route path="/messages/person1" element={<h1>Person 1</h1>} />
            <Route path="/messages/person2" element={<h1>Person 2</h1>} />  
            <Route path="/settings/account" element={<h1>Account</h1>} />
            <Route path="/settings/security" element={<h1>Security & Privacy</h1>} />
            <Route path="/settings/password" element={<h1>Password</h1>} />
            <Route path="/settings/notification" element={<h1>Notification</h1>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App