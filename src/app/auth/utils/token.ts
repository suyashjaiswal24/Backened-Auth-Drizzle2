import JWT from 'jsonwebtoken'

export interface TokenPayload {
    userId: string
}

const JWT_SECRET = 'myjwtsecret' // In production, use environment variables to store secrets

export function generateToken(payload: TokenPayload) {
    return JWT.sign(payload, JWT_SECRET, { expiresIn: '1h' })
}

export function verifyToken(token: string): TokenPayload {
    try {
        return JWT.verify(token, JWT_SECRET) as TokenPayload
    } catch (error) {
        throw new Error('Invalid token')
    }
}