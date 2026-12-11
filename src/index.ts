import express from 'express'
const app = express() 

import diaryRouter from './routes/diaries.js'

app.use(express.json()) //activa un middwleware para interpretar peticiones a formato JSON

const PORT = 3000

app.get('/ping', (_req, res) => {
    console.log('send ping a server')
    res.send('pong')
})  

app.use('/api/diaries', diaryRouter)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})