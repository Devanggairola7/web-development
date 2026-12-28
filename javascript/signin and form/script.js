/*let inp=document.querySelectorAll(".input");
console.dir(inp);
inp.forEach(function (i){
i.addEventListener("keydown",function(dets){
    if(dets.key==="Enter"){
        console.log("Pressed Enter");
    }
});
});
function details(){
    inp.forEach(function(i){
    console.log(i.value);
    });
}
let btn=document.querySelector("button");
btn.addEventListener("click",function(){
    details();
})*/
let form=document.querySelector("form");
let nm=document.querySelector("#name");
let em=document.querySelector("#emailid");
form.addEventListener("submit",function(dets){
    dets.preventDefault();
// name validation
let b= false;
if(nm.value.length>5||nm.value.length<10){
    b= true;
    console.log(true);
}
const regex= /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
let a=regex.test(em.value);
if(a==true&&b==true){
    alert("Registered successfully");
}

else{
    alert("unsuccessful entered correct details");
}
});
//name
