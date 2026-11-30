
function isPrime(num)
{

    let count = 0 ; 

    for(let i=1 ; i<=num ;i++)
    {
        if(num % i == 0)
        {
         //   console.log(i)
            count++;
        }
    }

   // console.log("count is ",count)

    return count == 2
}


for(let i=10 ; i<=30 ; i++)
{
    if(isPrime(i))
    {
        console.log(i)
    }
}