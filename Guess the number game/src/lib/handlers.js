export function handleAnswer() {
    if (answer === randomNumber) {
        const winMessage = { message: `You win! Number is ${randomNumber}`}
        client.write(JSON.stringify(winMessage))
    } else {
        const hint = answer < randomNumber ? "more" : "less"
        const hintMessage = { hint }
        client.write(JSON.stringify(hintMessage))
    }
}

export function handleRange(range, state) {
    const [minNumber, maxNumber] = range
                    .split('-')
                    .map(Number)

                state.minNumber = minNumber
                state.maxNumber = maxNumber

                if (!Number.isFinite(minNumber) || !Number.isFinite(minNumber)) {
                    throw new Error("Incorrect data schema")
                }

}

export function handleHint(hint, state) {
    if (clientMessage.hint === "more") {
                    state.minNumber = state.lastGuess + 1
                } else {
                    state.maxNumber = state.lastGuess - 1
                }
}
