import express from 'express'
import type {Express} from 'express'
import { authRouter } from './auth/routes.js'
import { authMiddleware } from './middleware/auth-middleware.js'

export function createExpressApp(): Express{
    const app = express()

    //Middlewares
    app.use(express.json())
    app.use(authMiddleware)

    //Routes
    app.use('/auth', authRouter)

    app.get('/', (req, res)=>{
        res.json({'message': "Hello from Express"})
    })

    return app;
}