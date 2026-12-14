
let arr = [6,-1,3,2,-5,8,-4,10]

let i = 0 ; 
let j = arr.length - 1;

while(i<j)
{
    // pos && neg

    if(arr[i]>=0 && arr[j]<0)
    {
        i++;
        j--;
    }

    // pos && pos
    else if(arr[i] >=0 && arr[j] >=0)
    {
        i++;
    }
    // neg && neg

    else if(arr[i] <0 && arr[j] <0)
    {
        j--;
    }
    else
    {
        let temp = arr[i]
        arr[i] = arr[j]
        arr[j] = temp
        i++;
        j--;
    }
}

console.log(arr)