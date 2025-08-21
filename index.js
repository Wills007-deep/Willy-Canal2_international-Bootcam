const btn =  document.getElementById("menu-btn");
const menu = document.getElementById("menu");

btn.addEventListener("click", () =>{
    if (menu.style.display === "block"){
        menu.display = "none";
    } else {
        menu.style.display = "block"
    }
})