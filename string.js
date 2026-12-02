// let textString = " Hello World "
// // methods
// /* toUpperCase
//  * toLowerCase
// trim 
//  */
// let caps = textString.toUpperCase()
// let lows = textString.toLowerCase()
// let fullLen = textString.length
// let trimmedStart = textString.trimStart
// let trimmedEnd = textString.trimEnd
// let trimmed = textString.trim()
// let trimmedLen = trimmed.length
// let searchStr = textString.includes("Hello")
// console.log(searchStr)
// // length is a prperty, while the ones that end in parenthesis are methods
// console.log(caps)
// console.log(lows)
// console.log(fullLen)
// console.log(trimmedStart)
// console.log(trimmedEnd)
// console.log(trimmed)
// console.log(trimmedLen)

// let firstName = "Esther"
// let lastName = "Ogbu"
// let fullName = firstName + lastName
// let sentence = `Her first name is ${firstName} and her last name is ${lastName}`
// console.log(fullName)
// console.log(sentence)

// let studentName = "Qoyyum"
// let Course = "JavaScript"
// let TutorName = "Ms. Esther"
// let sentence1 = `My name is ${studentName} and I just started taking ${Course}, I am being taught by ${TutorName}`
// console.log(sentence1)


// let signUpPassword = "Esther1234 "
// let savedPassword = signUpPassword.trim()
// let signInPassword = "Esther1234 "
// if(savedPassword === signInPassword){
//     console.log("Success")
// } else {
//     console.log("Failed")
// }

// const s = "I love JavaScript";
// let includes = s.includes("love")
// console.log(includes)
// let startsWith = s.startsWith("I")
// console.log(startsWith)
// let endsWith = s.endsWith("Script")
// console.log(endsWith)
// let indexOf  = s.indexOf("love")
// console.log(indexOf)
// let lastIndexOf = s.lastIndexOf("a")
// console.log(lastIndexOf)

// let fullName = "Qoyyum Lanre Yusuph"
// let firstName = fullName.slice(0,6)
// let lastName = fullName.slice(-6)
// let middleAndLastName = fullName.slice(7)
// let middleName = fullName.substring(7,12)

// console.log(fullName)
// console.log(firstName)
// console.log(lastName)
// console.log(middleAndLastName)
// console.log(middleName)

// let article = "Esther is a woman, Esther loves reading and Esther can teach"
// let replacing = article.replace("Esther", "She")
// let replacingAll = article.replaceAll(" Esther", " she")
// let cutString = article.slice(19)
// let replaceSome = cutString.replaceAll("Esther" , "She")
// // console.log(replacing)
// console.log(replacingAll)
// console.log(replaceSome)

// let christmasCheer = "Ho "
// let repeatCheer = christmasCheer.repeat(3)
// let trimmedEnd = repeatCheer.trimEnd()
// console.log(trimmedEnd)

// // split, join and concat
// const myFullName = "Esther-Uzoma-Ogbu"
// let commaSplit = myFullName.split(",")
// let spaceSplit = myFullName.split(" ")
// let dashSplit = myFullName.split("-")
// let charSplit = myFullName.split("")
// console.log(commaSplit)
// console.log(spaceSplit)
// console.log(dashSplit)
// console.log(charSplit)

// let newString = "She is a nice girl but she can be mean sometimes"
// let splitString = newString.split("she")
// let joinString = splitString.join("-")
// console.log(splitString)
// console.log(joinString)




// if(palindromeWord === reverseString){
//     console.log("This is a palindrome")
// } else {
//     console.log("This is not a palindrome")
// }
// console.log(reverseString)

const checkWord = (palindromeWord)=>{
    let reverseString = palindromeWord.split("").reverse().join("")

    if(palindromeWord === reverseString){
        console.log("This is a palindrome")
    } else {
        console.log("This is not a palindrome")
    }console.log(reverseString)
}

console.log(checkWord("racecar"))
console.log(checkWord("else"))
