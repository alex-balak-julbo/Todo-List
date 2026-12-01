
const input = document.getElementById("input");
const btn = document.getElementById("btn")
const ul = document.getElementById("ul")


console.log(input, btn, ul);


btn.addEventListener("click", () => {
    let input_value = input.value;
    const li = document.createElement("li")
    li.innerText = input_value;
    ul.appendChild(li);
})
