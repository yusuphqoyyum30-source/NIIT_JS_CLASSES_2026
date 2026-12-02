const calculateDiscount=(price)=>{
    if(price > 50000){
        let finalPrice = price - (price * 0.10)
        console.log(finalPrice)
    } else if(price >= 20000 && price <= 50000){
        let finalPrice = price - (price * 0.05)
        console.log(finalPrice)
    } else {
        let finalPrice = price
        console.log(finalPrice)
    }
}

calculateDiscount(51000)
calculateDiscount(50000)
calculateDiscount(19000)