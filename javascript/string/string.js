
let str1 = "Hello"
let str2 = `Hi`
let str3 = 'How Are U'


// ! length

console.log(str1.length)
console.log(str3.length)


// ! 1. toUpperCase() 

console.log("\t\t toUpperCase()")

console.log(str1.toUpperCase())  // HELLO
console.log(str1) // Hello


// ! 2. toLowerCase()

console.log("\t\t toLowerCase()")

console.log(str1.toLowerCase())
console.log(str1)

// ! 3. charAt()

console.log("\t\t charAt()")

console.log(str3.charAt(4));

// ! 4. trim()

console.log("\t\t trim() ")

let ename = " David Miller "

let ename1 = ename.trim()

console.log(ename.length)
console.log(ename)

console.log(ename1.length)
console.log(ename1)


// ! 5. includes()

console.log("\n\t\t includes() ")

console.log(ename.includes("Miller"))
console.log(ename.includes("miller"))
console.log(ename.includes("r"))


// ! 6. indexOf()

console.log("\n\t\t indexOf() ")

let state = "tamilnadu"

console.log(state.indexOf("t"))
console.log(state.indexOf("a"))
console.log(state.indexOf("b"))

// ! 7. lastIndexOf()

console.log("\n\t\t lastIndexOf() ")

console.log(state.lastIndexOf("a"))


// ! 8. concat()

console.log("\n\t\t concat() ")

let firstName = "rohit"
let lastName = "sharma"

let fullName = firstName.concat(" ",lastName)
console.log(fullName)

// ! 9. replace()

console.log("\n\t\t replace() ")

let msg = "I am from chennai, I love chennai"

console.log(msg.replace("chennai","bangalore"))

// ! 10. replaceAll()

console.log("\n\t\t replaceAll() ")

console.log(msg.replaceAll("chennai","bangalore"))


let password = "java123"
console.log(password.replace("a","#"))
console.log(password.replaceAll("a","#"))


// ! 11. split()

console.log("\n\t\t split() ")

let sentence = "we love javascript"

// todo : how to get character array
console.log(sentence.split(""))  // ['w','e', ......... 't']

//todo : how to get all the words 
console.log(sentence.split(" ")) // ['we','love','javscript']

console.log(sentence.split("a"))

console.log(sentence.split()) // ['we love javascript']


// ! 12. slice()

console.log("\n\t\t slice() ")


let sub = "javascript"

console.log(sub.slice(0,4))          // java
console.log(sub.slice(4))           // script
console.log(sub.slice(-6))         // script
console.log(sub.slice(-10,-6))    // java
console.log(sub.slice(3,0))     //


// ! 12. substring()

console.log("\n\t\t substring() ")

console.log(sub.substring(0,4))         // java
console.log(sub.substring(4))          // script
console.log(sub.substring(-6))        // javascript
console.log(sub.substring(-10,-6))   // 
console.log(sub.substring(3,0))     // jav