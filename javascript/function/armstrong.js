


function countDigit(num)
{
    let count = 0 ; 

    while(num > 0)
    {
        num = Math.floor(num/10);
        count++;
    }
    return count;
}

function isArmstrong(num)
{
     let count = countDigit(num)
     console.log("count ",count)

    let sum = 0 ;
    let temp = num ;  
    while(num > 0)
    {
       let ld = num % 10 ; 
       sum = sum + ld ** count ; 
       num = Math.floor(num/10)
    }

    console.log("sum ",sum)
    console.log("num ",num)
    console.log("temp ",temp)

    if(sum == temp)
        console.log("armstrong number")
    else
        console.log("not armstrong number")
}

isArmstrong(153)
isArmstrong(1634)
isArmstrong(123)

