
console.log("\t\t\t Object Destructure \n")

let emp = {
    eid : 101,
    ename : "john",
    age : 30,
    isMarried : true,
    sal : 25000,
    dept : "HR",
    skills : ["english","excel"]
}
console.log(emp.eid);
console.log(emp["eid"]);

let {eid , sal , ename,isMarried} = emp ;

console.log(eid);
console.log(sal);
console.log(ename);
console.log(isMarried);


console.log("\t\t\t  JSON \n")

console.log(emp)
console.log(typeof emp)

console.log("\t\t  JSON.stringify() \n")

// this method is used to convert any javascript object into json / string.

let emp2 = JSON.stringify(emp)
console.log(emp2)
console.log(typeof emp2)


let arr = [10,20,30,40]
console.log(arr)
console.log(typeof arr)

let arr2 = JSON.stringify(arr)
console.log(arr2)
console.log(typeof arr2)


console.log("\t\t  JSON.parse() \n")

let emp3 = JSON.parse(emp2)
console.log(emp3)
console.log(typeof emp3)


let arr3 = JSON.parse(arr2)
console.log(arr3)
console.log(typeof arr3)

