let a=3;// can varied
const b=23;//cannot be varied
console.log(a);// to print up in terminal
console.log(b);
//alert("True");// for the popup in website
//prompt("Enter a number");// to take input in pop up
let c=0;
//c=prompt("Enter a number");// to store input from the pop up given user input and stored in a variable that can varied
//data types
/*Float32Array
Float64Array
Int16Array
Int8Array
Int32Array
String*/
// if and else statement(conditional statements)
//== vs ===
//In JavaScript, == (loose equality) compares values after converting them to a common type, 
//while === (strict equality) compares both value and type without any type
if(a>b){
    console.log("A is greater than b");
}
else if(a===b){
    console.log("a is equal to b");
}
else{
    console.log("B  is greater than a ");
}
// loops
for(let i=0;i<8;i++){
    console.log(i+",");
}
// loop writing of way 
// breaking down the loop******** for(const var of array_name) here var can be anything 
const nums=[0,1,2,3,4,5,6];
for(let i=0;i<7;i++){// only when you know array size
    console.log(nums[i]);
}
for(const i in nums){
    console.log(nums[i]);
}
// functions 
function sum(a,b){
    const z=a+b;
    console.log("Sum is "+ z);// if you write down "sum is "+a+b it will concatenate rather than addition operation
}
sum(a,b);
//array
const open=[9,33,44,55,33,44,2];
let search =55;
for(const i  in open){// linear search
    if(open[i]===search){
        console.log("successful search , IN  index value:"+i);
    }
    else{
        continue ;
    }
}
// object creation
let obj={
    name: "PERSON",
    age: 90,
};
console.log(obj.name);
/*
******* JSON.stringfy(obj);// maded up in string 
then json  to normal JSON.parse(JSON.stringfy(obj));
*/
