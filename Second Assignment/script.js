// Alert with your name on page load
alert("My name is Qoyyum");

// Age in a variable + template literal
const age = 15;
console.log(`I am ${age} years old`);

// isEven function
function isEven(n) {
  return n % 2 === 0;
}
console.log(isEven(4));
console.log(isEven(7));

// Button changes background colour
document.querySelector("#colorBtn").addEventListener("click",() => {
  document.body.style.backgroundColor = "green";
});

// Input + button greets the user
const input1 = document.querySelector("#nameInput");
const output1 = document.querySelector("#nameOutput");
document.querySelector("#greetBtn").addEventListener("click",() => {
  output1.textContent = `Your name is ${input1.value} !`;
});

// Dark mode with classList.toggle
document.getElementById("darkBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
