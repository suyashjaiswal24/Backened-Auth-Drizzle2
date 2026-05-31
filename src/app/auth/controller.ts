import type { Request, Response } from 'express'
import { SignInSchema, SignupSchema } from './models.js'
import { usersAuthTable } from '../../db/schema.js'
import { eq } from 'drizzle-orm'
import { db } from '../../db/index.js'
import {randomBytes, createHmac} from 'crypto'
import { generateToken, TokenPayload } from './utils/token.js'

export class AuthController {
    public async handleSignup(req: Request, res: Response) {
        // Handle signup logic here
        const validationResult = await SignupSchema.safeParseAsync(req.body)

        if(validationResult.error){
            return res.status(400).json({error: validationResult.error.issues})
        }

        const {firstName, lastName, email, password} = validationResult.data

        const existingUser = await db.select().from(usersAuthTable).where(eq(usersAuthTable.email, email))

        if(existingUser.length > 0){
            return res.status(400).json({error: "User with this email already exists"})
        }

        const salt = randomBytes(16).toString('hex')
        const hashedPassword = createHmac('sha256', salt).update(password).digest('hex')

        const [newUser] = await db.insert(usersAuthTable).values({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            salt
        }).returning({id: usersAuthTable.id, email: usersAuthTable.email})

        res.status(201).json({message: "User created successfully", user: newUser})
    }   

    public async handleLogin(req: Request, res: Response) {
        // Handle login logic here
        const validationResult = await SignInSchema.safeParseAsync(req.body)

        if(validationResult.error){
            return res.status(400).json({error: validationResult.error.issues})
        }

        const {email, password} = validationResult.data
        const [existingUser] = await db.select().from(usersAuthTable).where(eq(usersAuthTable.email, email))

        if(!existingUser){
            return res.status(400).json({error: "User with this email does not exist"})
        }

        const salt = existingUser.salt!
        const hashedPassword = createHmac('sha256', salt).update(password).digest('hex')

        if(hashedPassword !== existingUser.password){
            return res.status(400).json({error: "Invalid email or password"})
        }

        //Token
        const token = generateToken({ userId: existingUser.id })

        res.status(200).json({message: "Login successful", data: {email: existingUser.email, id: existingUser.id, token}})
    }

    public async handleMe(req: Request, res: Response) {
        // Handle fetching user details here
        // @ts-ignore
        const {userId} = req.user! as TokenPayload

        const [user] = await db.select().from(usersAuthTable).where(eq(usersAuthTable.id, userId))

        if(!user){
            return res.status(404).json({error: "User not found"})
        }

        res.status(200).json({firstName: user.firstName, lastName: user.lastName, email: user.email})
    }
}