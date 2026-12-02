const calculate=(x,y,operator)=>{
    if(operator === "+"){
        console.log(x + y)
    } else if(operator === "-"){
        console.log(x - y)
    } else if(operator === "*"){
        console.log(x * y)
    } else if(operator === "/"){
        if(y !== 0){
            console.log(x / y)
        } else {
            console.log("Can not divide by zero")
        }
    } else {
        console.log("Invalid Operation")
    }
}

calculate(4,2,"+")
calculate(4,2,"-")
calculate(4,2,"*")
calculate(4,2,"/")
calculate(4,0,"/")
calculate(4,2,"u")