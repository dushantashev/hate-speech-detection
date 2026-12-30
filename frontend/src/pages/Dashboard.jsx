import { useState, useEffect } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Dashboard() {

    const navigate = useNavigate()

    const [text, setText] = useState("")
    const [result, setResult] = useState(null)
    const [loading, setLoading] = useState(false)
    const [history, setHistory] = useState([])
    const deleteHistory = async (id) => {
        try {
            const token = localStorage.getItem("token")

            await axios.delete(
                `http://localhost:5000/api/history/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setHistory(history.filter((item) => item.id !== id))

        } catch (error) {
            console.log(error)
            alert("Delete failed")
        }
    }
    const logout = () => {

        localStorage.removeItem("token")

        navigate("/")
    }

    const analyzeText = async () => {
        if (!text.trim()) return

        setLoading(true)
        setResult(null)

        try {
            const token = localStorage.getItem("token")

            const response = await axios.post(
                "http://localhost:5000/api/predict",
                { text },
                { headers: { Authorization: `Bearer ${token}` } }
            )

            setResult(response.data)
            fetchHistory()
        } catch (error) {
            console.log(error)
            alert("Prediction failed")
        }

        setLoading(false)
    }

    const fetchHistory = async () => {

        try {

            const token = localStorage.getItem("token")

            const response = await axios.get(
                "http://localhost:5000/api/history",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setHistory(response.data)

        } catch (error) {

            console.log(error)
        }

    }
    useEffect(() => {

        fetchHistory()

    }, [])

    const getColor = (label) => {

        if (label === "Normal") return "bg-green-500"

        if (label === "Offensive") return "bg-yellow-500"

        if (label === "Hate Speech") return "bg-red-600"

        return "bg-gray-500"
    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">

            <div className="w-full bg-black text-white p-4 flex justify-between items-center">

                <h1 className="text-2xl font-bold">
                    HateSpeech Detector
                </h1>

                <div className="flex gap-4">

                    <button
                        onClick={() => navigate("/profile")}
                        className="bg-blue-500 px-4 py-2 rounded-xl text-white"
                    >
                        Profile
                    </button>

                    <button
                        onClick={logout}
                        className="bg-red-500 px-4 py-2 rounded-xl text-white"
                    >
                        Logout
                    </button>

                </div>

            </div>

            <div className="flex items-center justify-center mt-20 px-4">

                <div className="w-full max-w-xl bg-white shadow-2xl rounded-2xl p-8">

                    <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">
                        Детектор за омраза
                    </h1>

                    <textarea
                        className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                        rows="5"
                        placeholder="Внеси текст за анализа..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />

                    <button
                        onClick={analyzeText}
                        className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition duration-200"
                    >
                        {loading ? "Анализирам..." : "Анализирај"}
                    </button>

                    {result && (

                        <div className={`mt-6 p-4 rounded-xl text-white ${getColor(result.label)}`}>

                            <h3 className="text-lg font-semibold">
                                Резултат:
                            </h3>


                            <p>
                                Класа: <strong>{result.label}</strong>
                            </p>

                            <p>
                                Доверба:
                                {" "}
                                {(result.confidence * 100).toFixed(2)}%
                            </p>

                        </div>
                    )}

                    <div className="fixed right-6 top-24 w-[350px] bg-white shadow-2xl rounded-2xl p-6 max-h-[80vh] overflow-y-auto">

                        <h2 className="text-3xl font-bold mb-6">
                            History
                        </h2>

                        {

                            history.map((item) => (



                                <div
                                    key={item.id}
                                    className="border border-gray-300 p-4 rounded-xl mb-4 shadow"
                                >

                                    <p className="mb-2">
                                        <strong>Text:</strong>
                                        {" "}
                                        {item.text}
                                    </p>

                                    <p className="mb-2">
                                        <strong>Label:</strong>
                                        {" "}
                                        {item.label}
                                    </p>

                                    <p>
                                        <strong>Confidence:</strong>
                                        {" "}
                                        {(item.confidence * 100).toFixed(2)}%
                                    </p>
                                    <button
                                        onClick={() => deleteHistory(item.id)}
                                        className="mt-3 bg-red-500 hover:bg-red-600 text-white text-sm px-3 py-1 rounded-lg"
                                    >
                                        Delete
                                    </button>
                                </div>
                            ))
                        }

                    </div>
                </div>

            </div>

        </div>
    )
}

export default Dashboard