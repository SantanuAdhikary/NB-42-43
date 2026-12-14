
class Emp
{
     ename ;
     eid ; 
     sal ; 

    constructor(ename , eid , sal)
    {
        this.ename = ename ;
        this.eid = eid ; 
        this.sal = sal;
        console.log("\n\t\t emp created \n")
    }
}

let e1 = new Emp("miller",101,60000);
console.log(e1)


let e2 = new Emp("scott",102,70000);
console.log(e2)


console.log("---------------------------------------------------")

console.log("\n\t\t Inheritance \n")


class Animal
{
    color = "Brown"
    legs = 4 
}

class Dog extends Animal
{
    tail = 1 ;
}

let dog1 = new Dog();
console.log(dog1);

let animal1 = new Animal()
console.log(animal1)


console.log("\n\t\t Inheritance with parameters")




class Parent
{
    flat 
    bike 

    constructor(flat, bike)
    {
        this.flat = flat 
        this.bike = bike
    }
}

class Child extends Parent
{
    constructor(flat , bike)
    {
        super(flat,bike)
    }
}

let c1 = new Child("2 BHK","RE")
console.log(c1)



console.log("-------------------------------------------------------")


console.log("\n\t\t  for of loop ")

// for , while , do while 



let arr = [10,20,30,40,50]

for(let ele of arr)
{
  console.log(ele)
}