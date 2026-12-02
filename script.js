const title = document.getElementById("title")
title.textContent = "Welcome!";
title.style.color = "purple";
title.style.backgroundColor = "black";
title.classList.add("big");
title.classList.remove("big");
title.classList.toggle("hidden");
title.innerHTML = "<b>Bold</b> welcome";
const note1 = document.querySelector(".note1");
note1.style.color = "red";
note1.style.backgroundColor = "pink";

const note2 = document.querySelector(".note2");
note2.style.color = "red";
note2.style.backgroundColor = "pink";

const btn = document.querySelector("#btn")
btn.style.backgroundColor = "blue"
btn.style.color = "white"
btn.style.borderRadius = "10px"
btn.style.width = "170px"
btn.style.height = "70px"
btn.style.fontWeight = "bold"
btn.addEventListener("click", function(){
    alert("You clicked me!");
})

const input = document.querySelector("#nameInput");
const output = document.querySelector("#output");

document.querySelector("#hiBtn").addEventListener("click", () =>{
    output.textContent = `Hello, ${input.value}!`;
});