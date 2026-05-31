import type {Request, Response, NextFunction} from 'express'
import { verifyToken } from '../auth/utils/token.js'

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
    const header = req.headers['authorization']
    if(!header){
        return next()
    }

    if(!header?.startsWith('Bearer ')){
        return res.status(401).json({error: "Invalid authorization header"})
    }

    const token = header.split(' ')[1]
    if(!token){
        return res.status(401).json({error: "Auth token must start with Bearer followed by the token"})
    }

    const user = verifyToken(token)

    //@ts-ignore
    req.user = user

    next()
}


export function restrictToAuthenticated(req: Request, res: Response, next: NextFunction) {
    // @ts-ignore
    if(!req.user){
        return res.status(401).json({error: "Unauthorized"})
    }
    next()
}