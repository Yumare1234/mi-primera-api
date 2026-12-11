import express from 'express'

const router = express.Router()

router.get('/', (_req, res) => {
    res.send('Hello World, Welcome to my first API')
})

router.post('/', (_req, res) => {
    res.send('Congratulations, you have created your first route in Express with TypeScript')
})

export default router 
