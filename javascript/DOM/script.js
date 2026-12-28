let button = document.querySelector("button");// dom selection
button.addEventListener("click",function(dets){
    alert("Hello you clicked the button");
});
let h1=document.getElementById("h1");
let h2=document.querySelector("h1");
console.dir(h2);
h2.textContent="Helloo";// text change using dom manipulation
let a=document.querySelector("a");
console.dir(a);
a.href="https://youtu.be/DeumyOzKqgI?si=5hdZU7Bz1Lc2FEY6";// Attribute manipulation
a.textContent="SKYFALL SONG";
let h=document.createElement("h1");
h.textContent="using dynamic dom manipulation";
let div=document.querySelector("body");
div.append(h);