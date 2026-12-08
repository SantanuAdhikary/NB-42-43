

let arr = [10,20,30,40,50]

let first = arr[0]

for(let i=1 ; i<arr.length ; i++)
{
    arr[i-1] =arr[i]
}

arr[arr.length -1] = first

console.log(arr)