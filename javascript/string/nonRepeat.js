


// first non-repeating character
// abcdabbedx

console.log("\n\t\t first non-repeating character")

let str4 = "abcdabbedx"

for(let i=0 ; i<str4.length;i++)
{
    let ch = str4.charAt(i);

    if(str4.indexOf(ch) == str4.lastIndexOf(ch))
    {
        console.log("ans is",ch);
        break;
    }
}