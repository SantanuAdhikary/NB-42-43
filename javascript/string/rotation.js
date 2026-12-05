

// ! check if second string is rotation of first string or not.

let isRotation = (str1,str2)=>{

   return (str1+str1).includes(str2)
}


console.log(isRotation("abcd","dcab"))