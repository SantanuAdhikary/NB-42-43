

console.log("\t\t\t array with number elements \n")

let arr = [10,20,30,40]

arr.map((ele)=>{
    console.log(ele);
})

console.log("\t\t\t array with string elements \n")

let names = ["rahul","john","blake","rohit"]

names.map((ele)=>{
    console.log(ele)
})

console.log("\t\t\t array with boolean elements \n")


let isMarried = [true,false,true,false]

isMarried.map((ele)=>{
    console.log(ele)
})


console.log("\t\t\t array with object elements \n")

let players = [ {
    name : "virat",
    age : 18,
    team : "rcb"
},
{
    name : "dhoni",
    age : 7,
    team : "csk"
},
{
    name : "rohit",
    age : 9 , 
    team : "mi"
},
{
    name : "gill",
    age : 8 , 
    team : 'gt'
}]

console.log(players.length)

console.log("-------------------------")

players.map((ele)=>{

    console.log("\n\t\t player details \n")

    console.log("name ",ele.name)
    console.log("age",ele.age)
    console.log("team ",ele.team)

})

