const axios = require("axios")

const { PrismaClient } = require("@prisma/client")

const prisma = new PrismaClient()

const predict = async (req, res) => {

    try {

        const { text } = req.body

        const response = await axios.post(
            process.env.FASTAPI_URL,
            {
                text
            }
        )

        const result = response.data

        await prisma.prediction.create({

            data: {

                text,

                label: result.label,

                confidence: result.confidence,

                userId: req.user.id

            }

        })

        res.json(result)

    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: error.message
        })
    }
}

const getHistory = async (req, res) => {

    try {

        const history = await prisma.prediction.findMany({

            where: {
                userId: req.user.id
            },

            orderBy: {
                createdAt: "desc"
            }

        })

        res.json(history)

    } catch (error) {

        console.log(error)

        res.status(500).json({
            message: error.message
        })
    }
}
const deleteHistory = async (req, res) => {
    try {
        const { id } = req.params

        await prisma.prediction.delete({
            where: {
                id: parseInt(id),
                userId: req.user.id
            }
        })

        res.json({ message: "Deleted" })

    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message })
    }
}

module.exports = { predict, getHistory, deleteHistory }
