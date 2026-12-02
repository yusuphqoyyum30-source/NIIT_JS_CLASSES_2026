const withdrawMoney = (accBalance,amount)=>{
    if(amount > accBalance){
        console.log("Insufficient funds")
    } else if(amount <= 0){
        console.log("Inavlid withdrawal amount")
    } else if(amount > 100000){
        console.log("Withdrawal limit exceeded")
    } else{
        console.log(accBalance - amount)
    }
}

withdrawMoney(90000,95000)
withdrawMoney(90000,0)
withdrawMoney(300000,200000)
withdrawMoney(300000,20000)