// //Print 1 to 10
for (let i = 1; i <= 10; i++) {
     console.log(i);
}

// //Print even numbers from 1 to 20
for (let i = 1; i <= 20; i++) {
    if(i % 2 === 0){
        console.log(i)
    }
}

// //print numbers from 10 down to 1
for (let i = 10; i >= 1; i--){
    console.log(i)
}

//sum of 1 to 50
let sum = 0;
for (let i = 1; i <= 50; i++) {
    sum += i
    console.log(sum)
} 

// //multiplication table of 5
for (let i = 1; i <= 12; i++){
    console.log(`5 * ${i}= ${i * 5}`)
}

console.log("this is a for loop")