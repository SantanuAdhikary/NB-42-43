

// ! Array

console.log("\t\t\t Array in Javascript")


// ! How to Declare 

let arr = ["hi",10,true]

// ! How to Access 

console.log(arr[0])
console.log(arr[1])
console.log(arr[2])

// ! How to print

console.log(arr)

// ! How to change the value 

arr[2] = false;
console.log(arr)


arr[9]= "hello"
console.log(arr)

console.log(arr[9])


// ! Methods of array

// ! 1. push()

console.log("\n\t\t push() ")

let names = ["john","miller","scott"]
console.log(names)

names.push("blake")
console.log(names)

// ! 2. pop()

console.log("\n\t\t pop() ")

let ages = [31,45,56]
console.log(ages)

ages.pop()
console.log(ages)


// ! 3. unshift()

console.log("\n\t\t unshift() ")

let sal = [10000,15000,20000]
console.log(sal)

sal.unshift(5000)
console.log(sal)


// ! 4. shift()

console.log("\n\t\t shift() ")

let eid = ["abc123","efg456","ghi789"]
console.log(eid)

eid.shift()
console.log(eid)

// ! 5. indexOf()

console.log("\n\t\t indexOf() ")

let arr2 = [10,20,5,10,20]

console.log(arr2.indexOf(5))              // 2
console.log(arr2.indexOf(20))            // 1

// ! 6. lastIndexOf()

console.log("\n\t\t lastIndexOf() ")

console.log(arr2.lastIndexOf(5))   // 2
console.log(arr2.lastIndexOf(20)) // 4

// ! 7. includes()

console.log("\n\t\t includes() ")

console.log(arr2.includes(5))
console.log(arr2.includes(50))

// ! 8. concat()

console.log("\n\t\t concat() ")

let frontend = ["html","css","js","react"]
let backend = ["node","express","mongodb"]

let fullstack = frontend.concat(backend)
console.log(fullstack)


