

let add =()=>{
    console.log("i am add function")
}


let sub =()=>{
    console.log("i am sub function")
}


let calculator = (operations)=>{

    operations()
}
calculator(add);
calculator(sub);

calculator(()=>{
    console.log("i am mul function")
});
calculator(function(){
    console.log("i am division function")
});