

console.log("finding leap year ")


let year = 2026


if(year % 100 == 0)
{
    console.log("it is century year")

    if(year % 400 == 0)
    {
        console.log("it is leap year")
    }
    else{
        console.log("it is not a leap year")
    }
}
else{
    console.log("it is not century year")

    if(year % 4 == 0)
    {
        console.log("it is leap year")
    }
    else{
        console.log("it is not leap year")
    }
}