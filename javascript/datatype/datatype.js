
console.log("\t\t variable in javascript")

// ! 1. var keyword 

var sname         // v.d
sname = "rahul"  // v.i
console.log(sname)

var sage = 13  // v.d and v.i
console.log(sage)

sage = 15     // r.i
console.log(sage)

var sname ; 

// ! 2. let keyword 

let ename          // v.d
ename = "miller"  // v.i
console.log(ename)

let eid = 101   // v.d and v.i
console.log(eid)

eid = 202     // r.i
console.log(eid)

// let ename;


console.log("\t\t\t datatype in javascript")


// !  Primitive Datatype


// !  1.  number 

let sal = 10000.90;
let age = 22 

console.log(sal)
console.log(age)

console.log(typeof sal)  // number
console.log(typeof age) // number

console.log("-----------------------------------------------")

// ! 2. string 

let companyName = "abc company"
console.log(companyName)
console.log(typeof companyName)

let gender = 'Male'
console.log(gender)
console.log(typeof gender)

let aboutEmp = `He 
is 
hardworking 
and 
smart`
console.log(aboutEmp)
console.log(typeof aboutEmp)


// ! String Interpolation / Template Literals 


let num1 = 10 ; 
let num2 = 20 ; 
let sum = num1 + num2 ; 

console.log(`the addition of ${num1} and ${num2} is ${sum}`)


// ! 3. boolean 

let isPlayer = false 
let isMarried = true
let hasChild = false 

console.log(typeof isPlayer)
console.log(typeof isMarried)


// ! 4. undefined 

let wifeName ; 

console.log(wifeName)           // undefined 
console.log(typeof wifeName)  // undefined


// ! 5. null 

let phNo = null

console.log(phNo)          // null
console.log(typeof phNo)  // object

// ! 6. bigint 

let tooMuchSal = 12345678909876543211234567890n

console.log(tooMuchSal)
console.log(typeof tooMuchSal)


// ! Non Primitive Datatype

// 1. function/methods   2. array  3. object


// ! const

const pi = 3.14;

