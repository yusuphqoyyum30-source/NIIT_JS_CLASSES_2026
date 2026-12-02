const calculateBonus=(salary,years)=>{
    if(salary > 100000 && years >= 5){
        let finalSalary = salary + (salary * 0.20)
        console.log(finalSalary)
    } else if (salary > 100000 || years >= 5){
        let finalSalary = salary + (salary * 0.10)
        console.log(finalSalary)
    } else {
        console.log("No bonus")
    }
}

calculateBonus(110000,5)
calculateBonus(110000,4)
calculateBonus(90000,5)
calculateBonus(10000,4)