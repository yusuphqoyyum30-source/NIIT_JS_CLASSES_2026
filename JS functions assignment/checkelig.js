const checkEligibility=(age)=> {
    if (age >= 18){
        console.log(`You are eligible to vote`)
    } else {
        console.log(`You are not eligible to vote`)
    }
}

checkEligibility(18)
checkEligibility(20)
checkEligibility(16)