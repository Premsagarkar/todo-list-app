let inputValue = document.getElementById("inputValue");
let btn = document.querySelector(".btn");
let todoLists = document.querySelector(".todoLists");

const addTodo = () => {
let pElem = document.createElement("div");
pElem.innerHTML = `
<span>${inputValue.value}</span>
<button class="deleteBtn">Delete</button>
`;

todoLists.append(pElem);

inputValue.value = "";

};

btn.addEventListener("click", () => {
addTodo();
});

todoLists.addEventListener("click", (event) => {

if(event.target.classList.contains("deleteBtn")){
event.target.parentElement.remove();
}

});