

let str = "hello"

// h -> 1 
// e -> 1 
// l -> 2 
// o -> 1


let freq = {}

for(let ch of str)
{
    if(freq[ch])
    {
         freq[ch]++
    }
    else{
        freq[ch] = 1 
    }
}
console.log(freq)