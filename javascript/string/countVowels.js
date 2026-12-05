

let vowels = "aeiouAEIOU"

let str = "santanu"
let count = 0 

for(let i=0 ; i<str.length;i++)
{
    let ch = str.charAt(i)
    if(vowels.includes(ch))
        count++;
}

console.log(count)