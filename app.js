import express from 'express'
import connectDB from './db/index.js'
import dotenv from 'dotenv'
import walletRouter from './routes/walletRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000
app.use(express.json())
app.use(walletRouter)

async function start() {
  try {
    await connectDB()
    app.listen(PORT, () => {
      console.log(`server started on port ${PORT}`)
    })
  } catch (error) {
    console.error('Error starting server')
  }
}
start()
