import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const loginUser = async (e) => {

        e.preventDefault()

        try {

            const response = await axios.post(
                "http://localhost:5000/api/auth/login",
                {
                    email,
                    password
                }
            )

            localStorage.setItem(
                "token",
                response.data.token
            )

            navigate("/dashboard")

        } catch (error) {

            console.log(error)

            alert("Login failed")
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={loginUser}
                className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]"
            >

                <h1 className="text-4xl font-bold text-center mb-8">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full border p-3 rounded-xl mb-4"
                />

                <button
                    className="w-full bg-indigo-600 text-white p-3 rounded-xl"
                >
                    Login
                </button>

                <p className="text-center mt-4">

                    No account?

                    <Link
                        to="/register"
                        className="text-indigo-600 ml-2"
                    >
                        Register
                    </Link>

                </p>

            </form>

        </div>
    )
}

export default Login