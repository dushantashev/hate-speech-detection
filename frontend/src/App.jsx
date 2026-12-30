import { Routes, Route, Navigate } from "react-router-dom"
import Profile from "./pages/Profile"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"

function ProtectedRoute({ children }) {

    const token = localStorage.getItem("token")

    if (!token) {
        return <Navigate to="/" />
    }

    return children
}

function App() {

    return (

        <Routes>

            <Route
                path="/login"
                element={<Login />}
            />
            <Route
                path="/"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/profile"
                element={
                    <ProtectedRoute>
                        <Profile />
                    </ProtectedRoute>
                }
            />

        </Routes>

    )
}

export default App