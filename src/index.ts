import { createServer } from 'node:http'
import { createExpressApp } from './app/index.js'

async function main() {
    try {
        const myServer = createServer(createExpressApp())
        const PORT: number = 3000

        myServer.listen(PORT, () => {
            console.log("HTTp Server is running on port", PORT)
        })
    } catch (error) {
        console.log("Server cannot be started with following reasong")
        throw error
    }
}

main()