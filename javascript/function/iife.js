

//!  IIFE (Immediate Invoke Function Expression)

console.log("\t\t\t IIFE");

(
function(){
    console.log("i am iife")
}
)();


(
    function()
    {
        console.log("database connected")
    }
)();



(
    function(port)
    {
        console.log(`server is connected on port no ${port} `)
    }
)(3000);


// ! Function currying 


function multiply(a)
{
   return function(b)
            {
                return function(c)
                {
                    return a * b * c ;
                }
            }
}

let res = multiply(1)(2)(3)
console.log(res)



function addition(a)
{
   return function(b)
   {
      return function(c)
      {
         return function(d)
         {
             return a + b + c + d ;
         }
      }
   }
}

let sum = addition(10)(20)(30)(40)
console.log(sum)

// ! Arrow Function 


let add = (a,b)=> a + b ;
console.log(add(10,20))


let addition2 = a => b => c=> d => a + b + c + d ;
console.log(addition2(10)(20)(30)(40))
         
      
   

