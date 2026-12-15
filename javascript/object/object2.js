

// ! Creating Object using Literals 


// ! How to Create Object in Javascript

let student = {
    sname : "rahul",
    sid : 101,
    isGood : false ,
    skills : ["sql","java","webtech"]
}
console.log(student)

// ! How to Access object values 

console.log("\t\t read / access ")

// todo :   objectname.keyname
// todo :   objectname[ "keyname" ]

console.log(student.sname);
console.log(student.sid);
console.log(student.skills);
console.log(student.skills[2]);
console.log(student["sid"])

// ! How to change the value 

console.log("\t\t update ")

student.sid = 202 
console.log(student)

// ! How to add new property

console.log("\t\t add ")

student.phNo = 9735678390
console.log(student)

// ! How to delete property

console.log("\t\t delete")

delete student.isGood
console.log(student)

console.log("-----------------------------------------")



console.log("\n\t\t\t Emp Object \n")


let emp = {
    ename : "miller",
    eid : "abc2345",
    phNo : 9834129080,
    isMarried : true,
    skills : ["frontend","backend","API testing"],
    address : {
        place : "bangalore",
        pin : 564879
    },
    work : function(){
         console.log("he works from 9 AM to 6 PM")
    }
}

console.log(emp)

console.log("place is ",emp.address.place)
emp.work()



// !  Object Methods 

console.log("\n\t\t\t Object Methods \n")

// !  1. Object.keys()

console.log("\n\t\t Object.keys() \n")

console.log(Object.keys(emp))

// [ 'ename', 'eid', 'phNo', 'isMarried', 'skills', 'address', 'work' ]

// ! 2. Object.values()

console.log("\n\t\t Object.values() \n")

console.log(Object.values(emp))

// ! 3. Object.entries()

console.log("\n\t\t Object.entries() \n")

console.log(Object.entries(emp))

// ! 4. Object.freeze()

console.log("\n\t\t Object.freeze() \n")

let laptop ={
    brand : "HP",
    price : 60000
}
console.log(laptop)

console.log("\n\t\t after freeze \n")

Object.freeze(laptop)

laptop.color = "black"    // we can't add 
delete laptop.price      // we can't delete
laptop.brand = "Dell"   // we can't update 
console.log(laptop)


// ! 5. Object.isFrozen()

console.log("\n\t\t Object.isFrozen() \n")

console.log(Object.isFrozen(laptop))    // true
console.log(Object.isFrozen(emp))      // false 


// ! 6. Object.seal()

console.log("\n\t\t Object.seal() \n")

let mobile = {
    brand : "samsung",
    price : 50000
}
console.log(mobile)

console.log("\n\t\t after seal \n")

Object.seal(mobile)

mobile.color = "black"     // we can't add 
delete mobile.brand       // we can't delete
mobile.brand ="nokia"    // here we can update*** 
console.log(mobile)      


// ! 7. Object.isSealed()

console.log("\n\t\t Object.isSealed() \n")

console.log(Object.isSealed(mobile))    // true
console.log(Object.isSealed(emp))      // false 


// ! 8. Object.assign()


console.log("\n\t\t Object.assign() \n")

let user = {
    uname : "smith",
    uid:1201
}

let address = {
   city : "bangalore",
   pin:123456
}

let jobDetails = {
    role : "developer",
    company : "abc",
    location : "madurai"
}

let userDetails = Object.assign({},user,address,jobDetails)
console.log(userDetails)

console.log("----jobdetails---")
console.log(jobDetails)

console.log("----address----")
console.log(address)

console.log("----user-----")
console.log(user)



// ! 9. hasOwnProperty()

console.log("\n\t\t hasOwnProperty() \n")


console.log(user.hasOwnProperty("uname"))
console.log(user.hasOwnProperty("phNo"))

