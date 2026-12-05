console.log("\n\t\t\t Palindrome")

// ! write one js function to check string is palindrome or not

// malayalam , madam , dad , mom , racecar 

let isPalindrome = (str)=>{
    let rev = "";

    for(let i=str.length-1 ; i>=0 ; i--)
    {
        rev = rev + str.charAt(i)
    }
    console.log("reverse is ",rev)
    console.log("original string is",str);
    
    return rev == str;
}

console.log(isPalindrome("malayalam"))
console.log("---------------")
console.log(isPalindrome("racecar"))
console.log("---------------")
console.log(isPalindrome("racedar"))