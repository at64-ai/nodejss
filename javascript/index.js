//  javascript is a interpreter language

console.log("hello world")
console.log("welcome to node.js")
console.log("welcome to node.js")
console.error("this is an error")
console.warn("please be on time")
console.table({
    "name":"arati",
    "work": "contract killer",
    "count":12
})
console.assert(2>0, "fr....bro")

// document prints the output only in page
document.write("hey there..i am in page")

// it popup the message in page
// alert("hey..pls login first")

// it conirms yes or no wala option by poping up
// confirm("are you sure??you like him")

// // prompt - it helps to input the value in string
// console.log(prompt("what is her name?"))

// // integer number in page
// console.log(
//     parseInt(
//         prompt("enter the first number")
//     )
// )

// decimal value ni accept garcha 
// console.log(
//     parseFloat(
//         prompt("enter the first number")
//     )
// )

// default valuem aafai dekauni value
console.log(
    parseFloat(
        prompt("enter the first number",22)
    )
)

// variable holds value using a variable name and a keyword(let, const, var)
// var - it is a function scope(can be redeclared same name)
var a=21
var a=24
console.log(a)

// let-let is a block scope (cannot be redeclare same name)
let b=22
let ba=2
console.log(b,ba)

const c=30
let cc=44
console.log(++cc)

// decrement
let dec=22
console.log(--dec)
console.log(dec--);

//logical operators
console.log("Ram"=="ram" && "Shyam" && 2 ==2 && 3>3)
console.log("Ram"=="ram" || "Shyam" || 2==2 || 3>3)

//assignmanet operators
let moneyFollows=500
moneyFollows-=400
moneyFollows+=100
moneyFollows*=5
moneyFollows/=2
moneyFollows**=2
console.log(moneyFollows)

//comparision operators
console.log(3>3);
console.log(3<3);
console.log(3<=3);
console.log(3>=3);
console.log(3=="3");  //value
console.log(3==="3");  //value and datatype
console.log(3!=3);  //j cha tesko opposite
console.log(3!=="3")

//if- it prints true value only
if(2==3){
    console.log("laa...lalala")
}
else{
    console.log("nonono")
}

// if else if
if (age>=65){
    console.log("senior citizen")
}else if(age>=18){
    console.log("youth")
}else if(age<18){
    console.log("minor")
}else{
    console.log("invalid age")
}

