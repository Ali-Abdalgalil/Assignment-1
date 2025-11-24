var createCounter = function (init) {
    let x = init
    return {
        increment: function () {
            x += 1
            return x
        },
        decrement: function () {
            x -= 1
            return x
        },
        reset: function () {
            x = init
            return x
        }
    }
}
let counter = createCounter(5)
console.log(counter.increment())
console.log(counter.decrement())
console.log(counter.reset())