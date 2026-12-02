// let x = 50
// let y = 10

// console.log(x - y)
// console.log(x + y)
// console.log(x/y)
// console.log(x * y)
// console.log(x%y)
// console.log(typeof("5" + 2))

// let a = 30
// let b = 15
// let c = 5
// let g = a+b-c
// let k = a-b+c
// let l = a/b%c

// console.log(g)
// console.log(k)
// console.log(l)

// let num = "42px"
// console.log(Number("42"))
// console.log(typeof(Number(num)))
// console.log(Number(num))
// console.log(parseInt(num))
// console.log(parseFloat("3.5kg"))
// console.log(String(42))
// console.log(Number.isNaN("42"))
// console.log(Number.isNaN(42))


// let num1 = 2
// console.log(Number.isNaN(num1))

// console.log((3.14159).toFixed(2));
// console.log((1250000).toLocaleString());
// console.log(Number.isInteger(4.2));
// console.log((42).toString());

// // Math
// console.log(Math.round(4.45))
// console.log(Math.floor(4.9))
// console.log(Math.ceil(4.1))
// console.log(Math.trunc(-4.7))
// console.log(Math.abs(-7))
// console.log(Math.max(3, 9, 2))
// console.log(Math.min(3, 9, 2))
// console.log(Math.sqrt(16))
// console.log(Math.pow(2, 3))

const roll = Math.floor(Math.random() * 6) + 1
console.log("this is the dice num "+ roll)
// A random item for an array
const tips = ["Drink water","Take a break","Stretch"]
const picks = tips[Math.floor(Math.random()*tips.length)]
console.log(picks)