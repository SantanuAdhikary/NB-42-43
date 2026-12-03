

let gcd = (a,b)=>{

    let min = Math.min(a,b)
    let ans =1

    for(let i=1 ; i<=min ; i++)
    {
        if(a % i==0 && b% i==0)
            ans = i;
    }
    console.log(`gcd of ${a} and ${b} is ${ans}`)
}

gcd(9,12)
gcd(12,24)
gcd(7,8)
gcd(12,18)