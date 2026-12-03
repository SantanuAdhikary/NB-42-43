
// ! 2. Anonymous Function


// function ()
// {

// }

// ! 3. Function with Expression 

console.log("\t\t\t  Function with Expression")

let add = function ()
{
   console.log("i am add function")
}

add()

//! convert binary into decimal by using function with expression


let convertDecimal = function(num){

    let sum = 0 ;
    let base = 1 

    while(num > 0)
    {
        let ld = num % 10 ; 
        sum = sum + ld * base; 
        base = base * 2 ;
        num = Math.floor(num/10);
    }

    console.log("sum is",sum)
}

convertDecimal(1010)
convertDecimal(1111)
convertDecimal(1100)
convertDecimal(1001)


// !  4. Arrow Function 

console.log("\t\t\t Arrow Function")

let sub = (a,b)=>{

    console.log("i am subtraction function")

    return a - b ; 

}

console.log(sub(50,10))


// ! 5. Nested function 

console.log("\t\t\t Nested Function")

let outer = ()=>{
    
    console.log("i am outer function")
    
    let inner =()=>{
        console.log("i am inner function")
    }
    inner();
}

outer();

// ! Lexical Scopping 

console.log("\t\t\t Lexical Scopping")


let parent = ()=>{
    console.log("\t\t i am parent function")
    let bike = "RE"
    let flat = "3 BHK"
    console.log("bike name is ",bike)
    
    let child =()=>{
        console.log("\t\t i am child function")
        let phone = "iphone"
        let laptop = "samsung"
        console.log("phone name is ",phone)
        console.log("laptop brand is ",laptop) 
        console.log("flat details is ",flat) 
    }
// console.log("phone name is ",phone)
    child()
}
parent()


// ! 6. Higher Order Function and callback Function

// if any function is taking another function as parameter / arguments is called as Higher Oder Function.

let hello = (person)=>{

    console.log("hello",person)
}

hello("miller")

let wish = (age)=>{

    console.log(`happy ${age}th birthday`)
}

wish(14)


let hi =(a)=>{
 
    a()
}

hi(()=>{
    console.log("how r u")
})