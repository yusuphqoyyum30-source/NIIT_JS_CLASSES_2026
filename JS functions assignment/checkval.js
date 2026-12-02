const checkValue = (num)=>{
    if (num > 0){
        console.log(`${num} is a positive number`)
    } else if (num < 0){
        console.log(`${num} is a negative number`)
    } else {
        console.log(`${num} is zero`)
    }
}

checkValue(-1)
checkValue(1)
checkValue(0)