
// ! Rest Paremeter 

console.log("\t\t\t Rest Paremeter \n")

let f1  = (a,b,...c)=>{

    console.log("a ->",a)
    console.log("b ->",b)
    console.log("c ->",c)
}
f1(10,20,30,40,50,60);


// ! Default Parameter 

console.log("\t\t\t Default Paremeter \n")

let wish = (user = "guest")=>{

    console.log("good morning ",user)
}

wish("john")
wish()

// ! Spread Operator (...)

console.log("\n\t\t spread Operator \n")


let arr = [10,20,30,40]
console.log(arr) // [10,20,30,40]

console.log(...arr) // 10 20 30 40 

console.log("\n\t\t combine arrays ")

let frontend = ["html","css","js"]
let backend =["node","exress","mongodb"]

let fullStack = [...frontend,...backend]
console.log(fullStack)


// ! adding element at the end 

console.log("\n\t\t  adding element at the end \n ")

let subjects = ["html","sql","java","mt"]

subjects = [...subjects,"react"]
console.log(subjects)


// ! spread operator for object

console.log("\n\t\t  combining objects using spread \n ")

let user ={
    userName : "john",
    userAge : 45
}
let address ={
    town : "vadapalani",
    state : "tamilnadu",
    pin: 123456
}
let userDetails = {...user,...address}
console.log(userDetails)



// ! adding element at the end 

console.log("\n\t\t  adding element at the end of object \n ")

let ob = {
    name  : "laptop",
    price : 65000
}
console.log(ob)

ob = {...ob, color : "black"}
console.log(ob)


// ! Shallow Copy

console.log("\n\t\t  Shallow Copy \n")

let a1 = [10,20,30]
let copy = a1 

copy.push(60)

console.log("copy ",copy)
console.log("a1 ",a1)

console.log("-----------------------")

// ! Deep Copy

console.log("\n\t\t  Deep Copy \n")

let a2 = [10,20,30]
let copy2 = [...a2]

copy2.push(60)

console.log("copy2 ",copy)
console.log("a2 ",a2)

console.log("\n\t\t  Deep Copy by json method \n")


let a3 = ["john","smith","blake"]

let temp = JSON.parse( JSON.stringify(a3) )

temp.push("miller")

console.log("temp ",temp)
console.log("a3 ",a3)
