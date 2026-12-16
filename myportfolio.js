const card = document.querySelector('.violet');
card.addEventListener("mouseover", function() {
    card.style.color = "rgb(38, 3, 71)";
});
card.addEventListener("mouseout", function() {
    card.style.color = "rgb(138, 43, 226)";
});

const cdimg = document.querySelector('.p-details');
cdimg.addEventListener("mouseover",function(){
cdimg.style.backgroundcolor = "rgb(67, 66, 68)";
});
