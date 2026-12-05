


let removeDuplicate = (str) =>{

    let ans = ""
    
    for(let i=0 ; i<str.length ; i++)
    {
        let ch = str.charAt(i);
    
        if(! ans.includes(ch))
            ans = ans + ch
    }   
    console.log(ans)
}
removeDuplicate("malayalam")
removeDuplicate("javascript")


