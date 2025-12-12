import express from "express"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(cors())

app.get("/status", (req, res) => {
    res.status(200).json({ message: "API ON" })
})

app.post("/message", (req, res) => {
    const { message } = req.body
    console.log(message)
    res.json({ message })   
})

app.listen(8888, () => {
    console.log("api is running")
})
