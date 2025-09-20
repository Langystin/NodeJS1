import net from 'net'
import getRandomNumber from './lib/randomnumber.js'
import { handleAnswer, handleHint, handleRange } from './lib/handlers.js'


export function createServer() {
    const server = net.createServer(connection => {
        console.log(`${connection.remoteAddress} connected`)
        
        const state = {
            minNumber: null,
            maxNumber: null,
            lastGuess: null
        }
        connection.on('data', (data) => {
            const clientMessage = JSON.parse(data.toString())

            if (clientMessage.range) {
                handleRange(clientMessage.range, state)

            } else if (clientMessage.hint) {
                handleHint(clientMessage.hint, state)
            } else if (clientMessage.message) {
                console.log(clientMessage.message)
                connection.destroy()
            }

            state.lastGuess = getRandomNumber(state.minNumber, state.maxNumber)
            const answerMessage = { answer: state.lastGuess }
            connection.write(JSON.stringify(answerMessage))
        })
    })



    server.on('error', (error) => {
        console.error(error)
    })

    console.log("Готов к игре...")


    return server
}

createServer().listen(5000)
