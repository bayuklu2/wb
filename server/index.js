import express from "express"
import db from './configs/Database.js'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import router from './routers/index.js'
import dotenv from 'dotenv'

const app = express()

dotenv.config() 
const PORT = process.env.PORT

const init = async() => {
    try {
        await db.authenticate()
        await db.sync({
            alter: true
        })
        console.log("Database Connceted!")
    } catch (error) {
        console.log(`Error: ${error}`)
    }
}

await init()

app.use(cors({
    credentials: true,
    origin: "http://localhost:5173"
}))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(router)

app.listen(PORT, () => {console.log(`App running at port ${PORT}`)})