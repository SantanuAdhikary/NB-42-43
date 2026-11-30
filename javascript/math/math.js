

//! 1. Math.max()

console.log(Math.max(5,1,2,4,8,3))


//! 2. Math.min()

console.log(Math.min(5,1,2,4,8,3))

//! 3. Math.sqrt()

console.log(Math.sqrt(4))     // 2
console.log(Math.sqrt(16))   // 4
console.log(Math.sqrt(100)) // 10

// ! 4. Math.abs()

console.log(Math.abs(-78))      // 78
console.log(Math.abs(-34.56))  // 34.56


// ! 5. Math.pow()

console.log(Math.pow(5,3))
console.log(Math.pow(2,5))

// ! 6. Math.floor()

console.log(Math.floor(15.4))       // 15
console.log(Math.floor(50.1))      // 50
console.log(Math.floor(99.999))   // 99

// ! 7. Math.ceil()

console.log(Math.ceil(17.8))   // 18
console.log(Math.ceil(15.1))  //  16


// ! 8. Math.round()

console.log(Math.round(14.6))  // 15
console.log(Math.round(14.1))  // 14
console.log(Math.round(99.5))  // 100



// ! 9. Math.random()


console.log(Math.random())


console.log("\t\t\t Generate random number b/w 0 to 9")

console.log(Math.floor(Math.random() * 10))

console.log("\t\t\t Generate random number b/w 20 to 50")

// start = 20 , end = 50
// Math.floor(Math.random()  * (end - start + 1)  + start )

let randomValue = Math.floor(Math.random() * 31 + 20)

console.log(randomValue) 

console.log("\t\t\t Generate one 4 digit OTP")

// 1000 - 9999

let otp = Math.floor(Math.random() * 9000 + 1000)
console.log(otp)
