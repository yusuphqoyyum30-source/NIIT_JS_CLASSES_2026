// function doHomework(subject, whenDone) {
//     console.log(`Doing ${subject} homework...`)
//     whenDone()
// }

// function celebrate() {
//     console.log("Done! Time to play")
// }

// doHomework("Maths",celebrate)

// // Or wrie the callback right there

// doHomework("English", () => console.log("Yay!"))

function calculate(x, y, z, operation) {
    return operation(x, y, z)
}

console.log(calculate(5, 3, 2, (x, y, z) => x + y - z))
console.log(calculate(5, 3, 2, (x, y, z) => x / y * z))
console.log(calculate(5, 3, 2, (x, y, z) => x * y % z))



// function appendName(name, append) {
//     return append(name)
// }

// console.log(appendName("Esther", () => "NIIT IKD" + " Esther"))

console.log("this is a callback function")