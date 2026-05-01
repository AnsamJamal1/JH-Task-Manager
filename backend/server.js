import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import taskRoutes from './routes/taskRoutes.js'
import cors from 'cors'

const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())
app.use('/api/tasks', taskRoutes)

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error('MongoDB connection error:', err))

app.get('/', (req, res) => {
  res.send('Hello World!, I am Ansam')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

export default app
