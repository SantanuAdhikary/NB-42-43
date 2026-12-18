const employees = [
  { id: 1, name: "Arun", age: 25, department: "IT", salary: 12000 },
  { id: 2, name: "Priya", age: 28, department: "HR", salary: 8000 },
  { id: 3, name: "Kumar", age: 32, department: "IT", salary: 15000 },
  { id: 4, name: "Divya", age: 24, department: "Sales", salary: 10000 },
  { id: 5, name: "Ravi", age: 30, department: "HR", salary: 18000 },
  { id: 6, name: "Sneha", age: 27, department: "IT", salary: 9000 },
  { id: 7, name: "Vijay", age: 35, department: "Sales", salary: 22000 },
  { id: 8, name: "Meena", age: 29, department: "IT", salary: 14000 },
  { id: 9, name: "Ajay", age: 23, department: "HR", salary: 7000 },
  { id: 10, name: "Anitha", age: 31, department: "Sales", salary: 16000 }
];


console.log("\n\t\t 1. employees whose salary is greater than 10000. \n")

let qsn1 = employees.filter((ele)=>{
    
    return ele.salary >10000
})

console.log(qsn1)


console.log("\n\t\t 2. employees who belong to the IT department \n")

let itEmp = employees.filter((ele)=>{
    return ele.department === "IT"
})

console.log(itEmp)

console.log("\n\t\t 3. employees whose age is between 25 and 30 and woring in HR department \n")

let qsn3 = employees.filter((ele)=>{
    return ele.age >=25 && ele.age <=30 && ele.department == "HR"
})

console.log(qsn3)

console.log("\n\t\t 4. Calculate the total salary of all employees. \n")

let totalSal = employees.reduce((acc,ele)=>{
    return acc + ele.salary
},0)

console.log(totalSal)

console.log("\n\t\t 5. Calculate the average salary of  employees who are working in Sales department. \n")


let salesEmp = employees.filter((ele)=> ele.department == "Sales")
// console.log(salesEmp)

let salesEmpSal = salesEmp.reduce((acc,ele)=> {
    return acc + ele.salary  
},0 ) 

console.log(salesEmpSal)

let avgSal =  salesEmpSal / salesEmp.length

console.log("avg sal of emp who are working in sales is ", avgSal)


console.log("\n\t\t 6. Count how many employees work in the IT department. \n")

console.log(itEmp.length)

console.log("\n\t\t 7. Calculate the total salary of HR employees. \n")

let hrSal = employees.filter((ele)=> ele.department == "HR").reduce((acc,ele)=> acc + ele.salary  , 0)

console.log(hrSal)