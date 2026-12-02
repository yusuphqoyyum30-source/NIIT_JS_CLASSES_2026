const checkWord = (palindromeWord)=>{
    let reverseString = palindromeWord.split("").reverse().join("")

    if(palindromeWord === reverseString){
        console.log("This is a palindrome")
    } else {
        console.log("This is not a palindrome")
    }console.log(reverseString)
}

console.log(checkWord("madam"))