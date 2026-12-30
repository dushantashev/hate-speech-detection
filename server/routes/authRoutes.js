const express = require("express")

const {
    register,
    login,
    updateUser,
    getProfile
} = require("../controllers/authController")

const authMiddleware = require("../middleware/authMiddleware")

const router = express.Router()

router.post("/register", register)

router.post("/login", login)

router.put(
    "/update",
    authMiddleware,
    updateUser
)

router.get(
    "/profile",
    authMiddleware,
    getProfile
)

module.exports = router