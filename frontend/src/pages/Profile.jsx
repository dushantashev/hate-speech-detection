import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

function Profile() {

    const navigate = useNavigate()

    const [user, setUser] = useState({

        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        username: ""

    })

    const [passwordData, setPasswordData] = useState({

        oldPassword: "",
        newPassword: ""

    })

    const fetchProfile = async () => {

        try {

            const token = localStorage.getItem("token")

            const response = await axios.get(
                "http://localhost:5000/api/auth/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setUser(response.data)

        } catch (error) {

            console.log(error)
        }
    }

    useEffect(() => {

        fetchProfile()

    }, [])

    const handleChange = (e) => {

        setUser({

            ...user,
            [e.target.name]: e.target.value

        })
    }

    const handlePasswordChange = (e) => {

        setPasswordData({

            ...passwordData,
            [e.target.name]: e.target.value

        })
    }

    const saveProfile = async () => {

        try {

            const token = localStorage.getItem("token")

            await axios.put(
                "http://localhost:5000/api/auth/update",
                {

                    firstName: user.firstName,
                    lastName: user.lastName,
                    phone: user.phone

                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            alert("Profile updated")

        } catch (error) {

            console.log(error)

            alert("Error updating profile")
        }
    }

    const changePassword = async () => {

        try {

            const token = localStorage.getItem("token")

            await axios.put(
                "http://localhost:5000/api/auth/password",
                passwordData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            alert("Password changed")

            setPasswordData({

                oldPassword: "",
                newPassword: ""

            })

        } catch (error) {

            console.log(error)

            alert("Error changing password")
        }
    }

    const logout = () => {

        localStorage.removeItem("token")

        navigate("/login")
    }

    return (

        <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-10">

            <div className="max-w-7xl mx-auto flex gap-8 flex-wrap">

                {/* LEFT SIDEBAR */}

                <div className="w-[300px] bg-slate-800 rounded-3xl shadow-2xl p-8 h-fit border border-slate-700">

                    <div className="flex flex-col items-center">

                        <div className="w-28 h-28 rounded-full bg-blue-500 flex items-center justify-center text-4xl font-bold">

                            {user.username?.charAt(0)?.toUpperCase()}

                        </div>

                        <h2 className="text-2xl font-bold mt-4">

                            {user.username}

                        </h2>

                        <p className="text-slate-400">

                            {user.email}

                        </p>

                        <div className="w-full mt-10 space-y-4">

                            <div className="bg-slate-700 rounded-xl p-4">

                                <p className="text-slate-400 text-sm">
                                    First Name
                                </p>

                                <p className="font-bold text-lg">
                                    {user.firstName || "Not set"}
                                </p>

                            </div>

                            <div className="bg-slate-700 rounded-xl p-4">

                                <p className="text-slate-400 text-sm">
                                    Last Name
                                </p>

                                <p className="font-bold text-lg">
                                    {user.lastName || "Not set"}
                                </p>

                            </div>

                            <div className="bg-slate-700 rounded-xl p-4">

                                <p className="text-slate-400 text-sm">
                                    Phone
                                </p>

                                <p className="font-bold text-lg">
                                    {user.phone || "Not set"}
                                </p>

                            </div>

                            <div className="bg-slate-700 rounded-xl p-4">

                                <p className="text-slate-400 text-sm">
                                    Status
                                </p>

                                <p className="text-green-400 font-bold">
                                    Active
                                </p>

                            </div>

                            <div className="bg-slate-700 rounded-xl p-4">

                                <p className="text-slate-400 text-sm">
                                    Role
                                </p>

                                <p className="font-bold">
                                    User
                                </p>

                            </div>

                        </div>

                    </div>


                    <button
                        onClick={logout}
                        className="w-full mt-8 bg-red-500 hover:bg-red-600 transition py-3 rounded-xl font-bold"
                    >
                        Logout
                    </button>

                </div>

                {/* RIGHT CONTENT */}

                <div className="flex-1 space-y-8">

                    {/* PROFILE INFO */}

                    <div className="bg-slate-800 rounded-3xl shadow-2xl p-8 border border-slate-700">

                        <h1 className="text-3xl font-bold mb-8">

                            Profile Settings

                        </h1>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <div>

                                <label className="block mb-2 text-slate-300">
                                    First Name
                                </label>

                                <input
                                    type="text"
                                    name="firstName"
                                    value={user.firstName || ""}
                                    onChange={handleChange}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-xl p-4 outline-none"
                                />

                            </div>

                            <div>

                                <label className="block mb-2 text-slate-300">
                                    Last Name
                                </label>

                                <input
                                    type="text"
                                    name="lastName"
                                    value={user.lastName || ""}
                                    onChange={handleChange}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-xl p-4 outline-none"
                                />

                            </div>

                            <div className="md:col-span-2">

                                <label className="block mb-2 text-slate-300">
                                    Phone
                                </label>

                                <input
                                    type="text"
                                    name="phone"
                                    value={user.phone || ""}
                                    onChange={handleChange}
                                    className="w-full bg-slate-700 border border-slate-600 rounded-xl p-4 outline-none"
                                />

                            </div>

                        </div>

                        <button
                            onClick={saveProfile}
                            className="mt-8 bg-blue-500 hover:bg-blue-600 transition px-8 py-3 rounded-xl font-bold"
                        >
                            Save Changes
                        </button>

                    </div>

                    {/* PASSWORD */}

                    <div className="bg-slate-800 rounded-3xl shadow-2xl p-8 border border-slate-700">

                        <h2 className="text-2xl font-bold mb-6">

                            Change Password

                        </h2>

                        <div className="space-y-6">

                            <input
                                type="password"
                                placeholder="Current Password"
                                name="oldPassword"
                                value={passwordData.oldPassword}
                                onChange={handlePasswordChange}
                                className="w-full bg-slate-700 border border-slate-600 rounded-xl p-4 outline-none"
                            />

                            <input
                                type="password"
                                placeholder="New Password"
                                name="newPassword"
                                value={passwordData.newPassword}
                                onChange={handlePasswordChange}
                                className="w-full bg-slate-700 border border-slate-600 rounded-xl p-4 outline-none"
                            />

                        </div>

                        <button
                            onClick={changePassword}
                            className="mt-8 bg-purple-500 hover:bg-purple-600 transition px-8 py-3 rounded-xl font-bold"
                        >
                            Update Password
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Profile