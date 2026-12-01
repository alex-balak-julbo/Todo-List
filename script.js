
const input = document.getElementById("input");
const btn = document.getElementById("btn")
const ul = document.getElementById("ul")
const checkbox = document.getElementById("checkbox")
const li_one = document.getElementById("li1")


console.log(input, btn, ul);


btn.addEventListener("click", () => {
    let input_value = input.value;
    const li = document.createElement("li")
    li.innerText = input_value;
    ul.appendChild(li);
})

checkbox.addEventListener('change', ()=> {
    if(checkbox.checked){
        li_one.style.textDecoration = "line-through";
    } else {
        li_one.style.textDecoration = "none";
    }
})
