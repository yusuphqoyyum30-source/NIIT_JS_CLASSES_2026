// // let names = ["Ayomi", "Ayo", "Victor", "Praise"]

// // console.log(names[3])
// // console.log(names.length)

// // // array methods
// // /*pop , push , shift , unshift */
// // console.log(names.pop())
// // console.log(names.push("Juwon"))
// // console.log(names.unshift("Jeff"))
// // console.log(names.shift())
// // console.log("this is the new names list : " + names)

// Higher order array methods
const products = [
    { name: "Rice",  price: 45000, inStock: true},
    { name: "Beans", price: 12000, inStock: false},
    { name: "Garri", price: 8000,  inStock: true},
    { name: "Yam",   price: 6500,  inStock: true}
];
// forEach Methods 
products.forEach(p => {
    console.log(p.inStock === true)
});

// products.forEach(p => {
//     console.log(p.name);
// });

// products.forEach((p, i) => {
//     console.log(`${i + 1}. ${p.name}`)
// })

let arrOfNums = [1,2,3,4,5,6,7,8,9,10]
// arrOfNums.forEach(num => {
//     console.log(num * 2);
// });

// Map method- today's code
const getAllNamesOfProducts = products.map(p => p.name)
const getAllPricesOfProducts = products.map(p => {
    return p.price
})
console.log(getAllNamesOfProducts)
console.log(getAllPricesOfProducts)

const multiply = arrOfNums.map(num => num * 2)
console.log(multiply)

const names = ["Esther","Blessing","Steph","Aanu"]
const append = names.map(names => {
    return `NIIT_IKD ${names}`
})
console.log(append)


const places = [
    {city: "Lagos", Population: 230000},
    {city: "Abuja", Population: 100000},
    {city: "Abk", Population: 50000},
    {city: "Ibadan", Population: 12000}
]

const cities = places.map(p => p.city)
console.log(cities)

const population = places.map(p => p.Population)
console.log(population)

const appendCity = places.map(p => {
    return `Nigeria_${p.city}`
})
console.log(appendCity)

// Filter method
const inStockProducts = products.filter(p => p.inStock === true)
console.log(inStockProducts)

const populated = places.filter(p => p.Population >= 100000)
console.log(populated)

const cheap = products.filter (p => p.price < 10000)
const available = products.filter(p => p.inStock)
const results = products.filter(p =>
    p.name.toLowerCase().includes(name.toLowerCase())
)

console.log(cheap)
console.log(available)
console.log(results)

console.log("this is me testing")