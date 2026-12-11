import express from 'express' //Importa el framework Express para crear un servidor web en Node.js
const app = express() 

import diaryRouter from './routes/diaries.js'

app.use(express.json()) //activa un middwleware para interpretar peticiones a formato JSON

const PORT = 3000

app.get('/ping', (_req, res) => { // Crea una ruta en la ruta /ping que responde con un "pong" cuando se hace una solicitud GET y imprime un mensaje en la consola
    console.log('send ping a server')
    res.send('pong')
})  

app.use('/api/diaries', diaryRouter)

app.listen(PORT, () => { // Inicia el servidor en el puerto especificado y muestra un mensaje en la consola indicando que el servidor está en funcionamiento
    console.log(`Server is running on port ${PORT}`)
})