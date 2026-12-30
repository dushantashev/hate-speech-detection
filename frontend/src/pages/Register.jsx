import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import axios from "axios"

function Register() {

    const navigate = useNavigate()

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const registerUser = async (e) => {

        e.preventDefault()

        try {

            await axios.post(
                "http://localhost:5000/api/auth/register",
                {
                    username,
                    email,
                    password
                }
            )

            alert("Registration successful")

            navigate("/")

        } catch (error) {

            console.log(error)

            alert("Registration failed")
        }
    }

    return (

        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <form
                onSubmit={registerUser}
                className="bg-white p-8 rounded-2xl shadow-2xl w-[400px]"
            >

                <h1 className="text-4xl font-bold text-center mb-8">
                    Register
                </h1>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full border p-3 rounded-xl mb-4"
                />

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
                    Register
                </button>

                <p className="text-center mt-4">

                    Already have an account?

                    <Link
                        to="/"
                        className="text-indigo-600 ml-2"
                    >
                        Login
                    </Link>

                </p>

            </form>

        </div>
    )
}

export default Register