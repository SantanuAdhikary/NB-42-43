
let sentence = "we love javascript"

let arr = sentence.split(" ")
console.log(arr)

let revSentence = ""

for(let i=0 ; i<arr.length ; i++)
{
    let word = arr[i]
    revWord = word.split("").reverse().join("")
    // console.log(revWord)
    revSentence = revSentence + revWord + " "
}
revSentence = revSentence.trim()
console.log(revSentence)

console.log(sentence.length)
console.log(revSentence.length)