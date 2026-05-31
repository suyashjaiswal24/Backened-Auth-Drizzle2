import express from 'express'
import type { Router } from 'express'
import { AuthController } from './controller.js'
import { restrictToAuthenticated } from '../middleware/auth-middleware.js'

export const authRouter: Router = express.Router()

const authController = new AuthController()

authRouter.post('/sign-up', authController.handleSignup.bind(authController))
authRouter.post('/login', authController.handleLogin.bind(authController))
authRouter.get('/me', restrictToAuthenticated, authController.handleMe.bind(authController))


