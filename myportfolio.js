const card = document.querySelector('.violet');
card.addEventListener("mouseover", function() {
    card.style.color = "rgb(38, 3, 71)";
});
card.addEventListener("mouseout", function() {
    card.style.color = "rgb(138, 43, 226)";
});
// ================= not working =============
const cdimg = document.querySelector('.p-details');
cdimg.addEventListener("mouseover",function(){
cdimg.style.backgroundcolor = "rgb(67, 66, 68)";
});
// ===============================
let menu = ["Home", "About", "Skills", "Projects", "Contact"];
let navbar = document.getElementById("navbar");
let ul = document.createElement("ul");
ul.classList.add("menus");
for (let i of menu) {

    let li = document.createElement("li");

    let link = document.createElement("a");

    link.textContent = i;
    link.href = "#" + i.toLowerCase();
    link.classList.add("menus");

    li.appendChild(link);
    ul.appendChild(li);
}
navbar.appendChild(ul);
