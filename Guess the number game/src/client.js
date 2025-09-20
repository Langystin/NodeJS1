import net from 'net'
import getRandomNumber from './lib/randomnumber.js'
import { handleAnswer } from './lib/handlers.js'

const [minNumber, maxNumber] = process.argv.slice(2).map(Number)

if (!Number.isFinite(minNumber) || !Number.isFinite(minNumber)) {
    throw new Error("Limits must be defined")
}

export const randomNumber = getRandomNumber(minNumber, maxNumber)


export const client = net.createConnection({ port: 5000 })

client.on('connect', () => {
    const numberMessage = { range: `${minNumber}-${maxNumber}` }
    client.write(JSON.stringify(numberMessage))

    client.on('data', (data) => {
        console.log(data.toString())
        const { answer } = JSON.parse(data.toString())
        handleAnswer(answer, randomNumber, client)
    })

})

