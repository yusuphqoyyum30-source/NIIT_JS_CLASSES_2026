// function greet (){
//     alert("Hello world")
//     console.log("Hello world");
// }

// greet()

// //function with parameters
// function greeting(name){
//     alert(`Hello ${name}`);
//     console.log(`Hello ${name}`);
// }
// greeting("Juwon");

// function addTwoNumbers(x,y){
//     console.log(x + y)
// }
// addTwoNumbers(10 , 20)
// addTwoNumbers(2 , 3)
// addTwoNumbers(25 , 30)


// function multiplyTwoNumbers(x,y){
//     console.log(x * y)
// }

// multiplyTwoNumbers(15,3)


// function moduloTwoNumbers(x,y){
//     console.log(x % y)
// }

// moduloTwoNumbers(15,3)


// function subtractTwoNumbers(x,y){
//     console.log(x - y)
// }

// subtractTwoNumbers(15,3)


// function divideTwoNumbers(x,y){
//     console.log(x / y)
// }

// divideTwoNumbers(15,3)

// //arrow functions
// const arrFunc = (name, course)=>{
//     console.log(`My name is ${name} and I am taking ${course}`);
// };
// arrFunc("Ife", "JavaScript")

// const getGrade =(score)=>{
//     if(score >=70){
//         console.log(`With your score of ${score}, your grade is A`) 
//     } else if (score >= 60){
//         console.log(`With your score of ${score} , your grade is B`)
//     } else if (score >= 50){
//         console.log(`With your score of ${score}, your grade is C`)
//     } else {
//         console.log("Please retake the exams");
//     }
// };

// getGrade(90)
// getGrade(60)
// getGrade(15)

const getJSGrade =(name, score)=>{
    if(score >=70){
        console.log(`Your name is ${name}. With your score of ${score}, your grade is A`) 
    } else if (score >= 60){
        console.log(`Your name is ${name}. With your score of ${score} , your grade is B`)
    } else if (score >= 50){
        console.log(`Your name is ${name}. With your score of ${score}, your grade is C`)
    } else {
        console.log("Please retake the exams");
    }
};
getJSGrade("Qoyyum",90)
getJSGrade("Qoyyum",60)
getJSGrade("Qoyyum",15)