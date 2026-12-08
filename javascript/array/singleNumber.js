
let arr = [2,1,4,1,4,3,2]


for(let i=0 ; i<arr.length ; i++)
{
    let count = 0 ; 
    for(let j=0 ; j<arr.length ; j++)
    {
        if(arr[i] == arr[j])
        {
           count++;
        }
    }

    if(count == 1)
    {
        console.log(arr[i])
        break;
    }
}



console.log("---------------------------------------")


let ans = 0 

for(let i=0 ; i<arr.length ; i++)
{
    ans = ans ^ arr[i]
}

console.log("Missing number is ",ans)