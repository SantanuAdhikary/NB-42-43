

let arr = [2,0,1,5,0,7,0,9]

console.log(arr)

let i = 0 , j = 0 

while(j<arr.length)
{
    if(arr[j]==0)
    {
          j++;
    }
    else{
         let temp = arr[i]
         arr[i] = arr[j]
         arr[j] = temp
         i++;
         j++;
    }
}

console.log("after moving zero")

console.log(arr)