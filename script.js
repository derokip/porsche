const menu = document.querySelector("button");
const list = document.querySelector(".list");
const closeBtn = document.querySelector(".close");

menu.addEventListener("click", () => {
    closeBtn.classList.toggle("active");
    menu.classList.toggle("active");
    list.classList.toggle("active");
})