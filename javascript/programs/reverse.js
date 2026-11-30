
// count digits

let num = 9182
let count = 0 

while(num > 0)
{
    num = Math.floor(num / 10)
    count ++;
}

console.log(`total digit count is ${count}`)


console.log("\t\t\t Perfect Square ")

//! perfect square

// 25 , 4, 9, 100,144,225,625 ✅
// 15 ,20,40,19,35 ❌

let num2 = 25