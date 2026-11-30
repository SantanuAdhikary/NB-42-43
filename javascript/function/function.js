
console.log("\t\t\t function in js")


// ! 1. Named Function

console.log("\t\t Named function in js")

function add()
{
    console.log(20 + 30)
}

add()
add()

// ! function with parameters

console.log("\t\t Named function with parameters")

function sub(a,b)
{
  console.log(`subtraction of ${a} and ${b} is ${a-b}`)
}

sub(50,20)
sub(80,30)

// ! function with return 

console.log("\t\t Named function with return")

function multiply(a,b)
{
    return a * b ; 
}

let mul = multiply(4,10)
console.log(mul)

console.log(multiply(6,5))