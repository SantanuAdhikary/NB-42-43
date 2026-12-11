

// ! 1. map()

console.log("\t\t\t map() method")

let arr = [10,20,30,40,50]

console.log("\n\t\t map() method for traversing array \n")

arr.map((ele , index , array)=>{

    console.log(ele , index, array)
})

let m1 = arr.map((ele)=>{
   return ele + 5;
})

console.log(m1)

let users = ["miller","john","blake","david"]
console.log(users)

let upper = users.map((ele)=>{
   return ele.toUpperCase();
})

console.log(upper)



// ! 2. filter()

console.log("\n\t\t filter() method  \n")

let prices = [1200,350,600,3210,2300,800]

let filteredPrices = prices.filter((ele)=>{
     return ele > 1000
})

console.log(filteredPrices)

// [1200,350,3210,2300,800]

let f1 = prices.filter((ele)=>{
    return ele != 600
})
console.log(f1)


// ! 3.  find()

console.log("\n\t\t find() method  \n")

let eid = [101,109,207,704,803]

let id = eid.find((ele)=>{
    return ele == 704
})

console.log(id)

// ! 4. forEach()

console.log("\n\t\t forEach() method  \n")

let arr2 =[9,1,8,2,7,3]

let f2 = arr2.forEach((ele,index,array)=>{
    
    console.log(index,ele,array)
    
   return ele  // can't return 
})

console.log(f2)  // undefined


// ! 5. sort()

console.log("\n\t\t sort() method  \n")

console.log("\n\t ascending order \n")

let arr3 = [7,2,1,9,6,3]

arr3.sort((a,b)=> a - b)

console.log(arr3) 

console.log("\n\t descending order \n")

let arr4 = [7,2,1,9,6,3]

arr4.sort((a,b)=> b - a)

console.log(arr4)


console.log("\n\t sorting string \n")

let fruits = ["mango","grapes","jackfruit","apple","orange","banana"]

fruits.sort((a,b)=> a.localeCompare(b) )

console.log(fruits)


// !  6. reduce()

console.log("\n\t\t reduce() method")


let ages = [17,18,15,19,21]


let totalAge = ages.reduce((acc,ele)=>{

    return acc + ele;
}, 0)

console.log(totalAge)

let mul = ages.reduce((acc,ele)=>{
    return acc * ele
},1)

console.log(mul)

// let sum = 0 

// ages.map((ele)=>{
//     sum = sum + ele
// })

// console.log(sum)


console.log("--------------------------------------")


let arr5 = [10,2,3,4,5]

let sum = arr5.reduce((acc,ele)=>{
    console.log("acc value is ",acc)
    return acc * ele;
})

console.log(sum)