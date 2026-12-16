// ! for in loop

console.log("\n\t\t\t for in loop (string) \n");

let str = "hello";

for (let i in str) {
  console.log(i, str[i]);
}

console.log("\n\t\t\t for in loop ( array) \n ");

let arr1 = [10, 20, 30, 40, 50];

for (let i in arr1) {
  console.log(i, arr1[i]);
}

console.log("\n\t\t\t for in loop ( object) \n ");

let laptop = {
  brand: "acer",
  color: "black",
  price: 70000,
  RAM: "16 GB",
};

for (let key in laptop) {
  console.log(key, laptop[key]);
}

console.log("\n\t\t\t for of loop (string) \n");

for (let ch of str) {
  console.log(ch);
}

console.log("\n\t\t\t for of loop (array) \n");


for(let ele of arr1)
{
    console.log(ele)
}


// todo : for of loop is not possible for object

// for(let ele of laptop)
// {
//     console.log(ele)
// }