# JAVASCRIPT

* Javascript is one programming language used to add functionality in our webpage that is created by html and css.

## How many ways we can write js code ?

* we can write js code in two ways.

1. Internal Javascript
2. External Javascript

### Internal Javascript 

* it is the process of writing the js code inside the html file.

* for this we need <script></script> tag.

* this tag should be written inside the <body></body> tag at the end.

### External Javascript 

* it is the process of writing js code in separate js file.

* javascript file ext will be `.js`

* after that the js file we have to connect with html file by using <script> </script> tag.


## Tokens 

 * tokens are the basic building blocks of any programming language.

 * tokens are categorized in 5 types.

 1. keywords 
 2. identifiers
 3. literals 
 4. separators 
 5. operators 

 ### 1. keywords

 * keywords are predefined words / reserved words which should be written in lowercase.

 * keywords can not be used as identifiers.

 ex: 
     if , else , for , while , let , var 

 ### 2. Identifiers 

 * any component where we can provide name is called as identifier.

* methods/functions , variable , class 

 #### Rules Of Identifers

 * we can't start with number but in between we can provide.

 * special character we can give only `_` and `$`.

 * we can't give any space in between.

 * keywords can not be used as identifiers.

### 3. Separators

 * it is used to separate the statements.

 ex: 
     comma(,) , semicolon(;) , space( ) etc 



## Variable

* variable is container where we can store the data.
* in javascript for declaring varible we need `var`, `let` and `const` keywords.

### var keyword

* by using this `var` keyword, we can declare, initialize, re-initialize and *re-declare* any variable.

### let keyword

* by using `let` keyword we can perform declare, initialize, re-initialize but we **can't perform re-declaration**

### const keyword

* `const` is used to declare constant value, that we can't change through out in our program. 

* here we can't perform re-declaration and re-initialization. 

* here **declaration and initialization should be done in same line**

```js


// ! 1. var keyword 

var sname         // v.d
sname = "rahul"  // v.i
console.log(sname)

var sage = 13  // v.d and v.i
console.log(sage)

sage = 15     // r.i
console.log(sage)

var sname ;  // re-declaration

// ! 2. let keyword 

let ename          // v.d
ename = "miller"  // v.i
console.log(ename)

let eid = 101   // v.d and v.i
console.log(eid)

eid = 202     // r.i
console.log(eid)

 let ename;  // re-declaration ❌


 // ! const

const pi = 3.14; 

cont pi ; ❌
pi = 5.6; ❌

const a ; ❌

```


## Difference b/w var and let*

1. in `let` keyword re-declaration is not possible , but in `var` keyword re-declartion is possible.

*eg:*
```js 
      var a = 10 ; 
      var a ; ✅

      let b = 90 ; 
      let b ;  ❌
```

2. `let` keyword having *block scope* but `var` keyword having `functional scope` and `global scope`

eg:

```js
          {
             var x = 10 ; 
             let y = 20 ; 
             const z = 30 ; 

             console.log(x);  // 10
             console.log(y);  // 20
             console.log(z);  // 30
          }
             console.log(x);  // 10  ✅
             console.log(y);  ❌
             console.log(z);  ❌


      function scope()
      {
          for(var i=1 ; i<=5 ;i++)
          {

          }

          console.log(i); // 6 
      }

      scope()
```

3. **variable hoisting** is possible in `var` keyword but in `let` not possible.


### what is Variable Hoisting

* if we declared any variable by using `var` keyword and we access it before its declartion.
the declaration will move to top and it will give the output as `undefined`.
this process is called *variable hoisting*.

eg: 

```js

              console.log(x);   // undefined
              var x ; 


              console.log(y);   // undefined
              var y = 20 ;
```





## Datatype 

* `Datatype` is used to know what kind of data we want to store in any variable.

* in js we have two types of datatype.

1. Primitive 
2. Non-Primitive


### How to know / check datatype in js ??

* to check the datatype of any variable we have to use **type of** operator.

### Primitive Datatype

#### 1. number datatype

* in js both decimal and non-decimal values are called as number.

```js
  let age = 10 
  let height = 4.6

  console.log(typeof age)     // number
  console.log(typeof height) // number
```

#### 2. string datatype

* `string` is a collection of single or multiple characters enclosed with single quotes('')/ double qoutes("") / backticks(``)

* by using `backticks` we can take multi-line strings and we can do **string interpolation**

```js

let companyName = "abc company"
console.log(companyName)
console.log(typeof companyName)  // string

let gender = 'Male'
console.log(gender)
console.log(typeof gender)  // string

let aboutEmp = `He 
is 
hardworking 
and 
smart`
console.log(aboutEmp)  
console.log(typeof aboutEmp) // string
```

#### What Is String Interpolation / Template Literals ???

* it is the process of accessing any value of variable inside the string. 

* for this we have to take the string by using backticks and the variable we will access that should be wrapped by using ${ }

```js
let num1 = 10 ; 
let num2 = 20 ; 
let sum = num1 + num2 ; 
console.log(`the addition of ${num1} and ${num2} is ${sum}`)
// the addition of of 10 and 20 is 30
```

#### 3. boolean 

* it can accepts only true / false .

```js
let isPlayer = false 
let isMarried = true
let hasChild = false 

console.log(typeof isPlayer)
console.log(typeof isMarried)
```

#### 4. undefined 

* any variable that is declared but not initialized is called undefined.

* **typeof undefined is undefined**

```js
let wifeName ; 

console.log(wifeName)           // undefined 
console.log(typeof wifeName)  // undefined
```

#### 5. null 

* `null` is when the programmer intentionally assign the value as null.

* **typeof null is object**

```js
let phNo = null

console.log(phNo)          // null
console.log(typeof phNo)  // object
```

#### 6. bigint

* it is used to define one large integer number.

* to make number as bigint we have to use `n` as suffix.

```js
     let x = 2n ; 
     console.log(typeof x); // bigint
```

### NonPrimitive Datatype

* in js we have 3 types of Non-Primitive Datatype

1. function 
2. array
3. object



## what is the difference b/w == and === ??

* `==` checks only the value not the datatype but `===` checks both value and datatype. 

```js
      console.log( 20 == "20" )    // true
      console.log( 20 === "20" )  // false
```



## Function in Javascript

* function is one block of code performing some specific task.

* function is used for code reusability.

### Named Function 

* function having name , is called **Named Function.**

*syntax*

function functionname()
{

}

functionname()

* for executing the function we should call the function by the functionname.

**function with parameters**
```js

    function add(a, b)
    {
        console.log(a + b)
    }

    add(2,8)
    add(25,80)

```

**function with return statement**

```js
      function sub(a,b)
      {
          return a - b ;
      }

      let res = sub(40,10)
      console.log(res)
```





### Anonymous Function 

* any function that does not have name is called as *anonymous function*

*syntax*

function()
{

}

* here we can't execute the function because this function does not have any name.

### Function with Expression 

*syntax*: 

   variable = function()
              {
                  
              }

  *example*

  ```js

            let add = function()
                     {
                          console.log(10 + 5);
                     }

              add();
  ```

**write one js program to check number is prime or not by using function**


### Arrow Function 

*syntax*

variable = ()=>{

}

*example*

```js
          let add =(a,b)=>{
            console.log(a+b);
          }
          add();
```

**Note: in arrow function if there is only one statement that time no need to use return keyword and { }**


```js

     let multiply = (a,b)=> a * b ;

     console.log(multiply(2,8));
     
```


**write a js program to find the numbe is armstrong or not**


### Nested Function

* creating one function inside another function is called as nested function.

*eg*
```js
      let outer = ()=>{
          console.log("i am outer function")

          let inner= ()=>{
              console.log("i am inner function")
          }
          inner();
      }
      outer();
```

#### what is Lexical Scooping

* in nested function inner function can access the properties of outer function but the outer function can't access the properties of inner function is called as *Lexical Scooping*

```js
        let parent = ()=>{

        let bike = "RE"

        let child = ()=>{
                let mobile = "iphone"
                console.log(`bike name is : ${bike}`)
                console.log(`mobile name is : ${mobile}`)
        }

        // console.log(mobile)  not possible

        child();
        }

        parent();
```

### Higher Order Function and Callback Function 

**HigherOrderFunction**

* any function that takes/accepts any other function as parameter/argument is called as *HigherOrder function*

**callback function**

* the function we are sending as a argument to the higher order function, is called as *callback function*


```js
        let abc = (x)=>{

        console.log("i am abc function")
        x();
        }

        abc(()=>{

        console.log("how are you")
        })
```

### IIFE (Immediate Invoke Function Expression)

* this funcion executes only once.
*eg:*
```js
         (
            function()
            {
              console.log("database connected")
            }
         )();

      // iife function with parameter

      (
        function(port)
        {
            console.log("server is running on port number ",port)
        }
      )(3000);
```



## String 

* String is single or collection of characters enclosed with single quote/double quote / backticks.

eg:

```js

      let str1 = 'hi'
      let str2 = "hi"
      let str3 = `hello
      how 
      are 
      you`
```

**note:** 
         if we want to take multiline string then we can enclosed the string by using backtick.

### String Interpolation / Template Literals

* accessing the variable inside string is called template literals.
* for this string should be enclosed with backtick and the variable we want to access should be written inside ${}

eg: 

```js

        let a = 10 ; 
        let b = 20 ;
        let myName = "santanu"

        console.log(`the addition of ${a} and ${b} is : ${a+b}`)

        console.log(`my name is : ${myName}`)
```


**lenth property**

 * it is used to know the length of any string.

```js
      let msg = "how are you"
      console.log(msg.length);   // 11
```

### String Methods 

**1. toUpperCase()**
    
   * this method is used to convert the string into uppercase and it will return one new string.

   * it will not change the original string.

  ```js
          let str4 = "Hello"

          let upper = str4.toUpperCase();
          console.log(upper)                    // HELLO

          console.log(str4.toUpperCase())      // HELLO

          console.log(str4)         // Hello
  ```


**2. toLowerCase()**
    
   * this method is used to convert the string into lowercase and it will return one new string.

   * it will not change the original string.

**3. trim()**

  * this method is used to remove space from both the sides of the string. 
eg: 
  ```js
          let str6 = "  hi  "
          let str7 = str6.trim();

        console.log(str6.length)    // 6
        console.log(str7.length)   // 2
  ```

**4. indexOf()**

 * it is used to know the index of the given character.

 * it will take the first occurance of the character.

 * if the character is not present, it will return -1.

 ```js
      let str8 = "hello how are you"
      console.log(str8.indexOf('o'))   // 4
      console.log(str8.indexOf('l'))  // 2
      console.log(str8.indexOf('z')) // -1
 ```

 
**5. lastIndexOf()**

 * it will take the last occurance index of the character.

 * if the character is not present, it will return -1.

 ```js
        console.log(str8.lastIndexOf('o'))  // 15
      console.log(str8.lastIndexOf('l'))   // 3
      console.log(str8.lastIndexOf('z'))  // -1
 ```

 **6. charAt()**

  * this method is used to know which character is present at the given index.

  ```js
          console.log(str8.charAt(1))  // e
  ```

  **7. concat()**

  * this method is used to combine / merge two or more than two strings and it will return one new string.

  ```js
          console.log(str7.concat(" ",str8)) // hi hello how are you
  ```

  **8. includes()**

  * it is used to know the given string is present or not. 

  * if it is present it will return true otherwise it will return false.

  ```js
     
      console.log(str8.includes("me"))     // false
      console.log(str8.includes("you"))   // true 
  ```


  **9. replace()**

  * this method is used to replace one string with another string.
  * it will replace only the first one.

  ```js
    let sentence = `I am from bangalore, I love bangalore`

    console.log(sentence.replace("bangalore","chennai"))  

    // I am from chennai, I love bangalore.
  ```

  **10. replaceAll()**

  * this method is used to replace all the string.

  ```js
     console.log(sentence.replaceAll("bangalore","chennai"))  

    // I am from chennai, I love chennai.
  ```

  **11. split()**

  * this method is used to convert string into array.

  ```js
     let greet =  "how are you"

    console.log(greet.split(" "))  // ["how","are","you"]
    console.log(greet.split(""))  // ['h', 'o', 'w', ' ', 'a', 'r', 'e', ' ', 'y', 'o', 'u']
    console.log(greet.split())   // ['how are you']
  ```


  **12. slice()**

  * this method is used to extract some part of another string.

  * it takes two parameters. (startIndex, endIndex) , it does not include endIndex value.

  * slice() can take negative indexing also.

  * endIndex value should be greater than startIndex.


  **13. substring()**

  * this method is also used to extract some part of another string.

  * it takes two parameters. (startIndex, endIndex) , it does not include endIndex value.

  * here we can't provide negative value. if we are using that will be considered as 0.

  * here if we are giving endIndex value smaller than startIndex , it will swap the values and provide the output.

## Array 

* Array is one linear data-structure where we can store multiple values in continuous manner.

* in javascript we can store both homogeneous and heterogeneous data inside array.

* array index starts from 0.

**How to declare Array**
```js
       let arr = [10,20,30]
       console.log(arr);
```

**How to access Array elements**

```js
       console.log(arr[0])
       console.log(arr[1])
```

**How to modify array element**

```js
          arr[2] = 300;
```

### Array Methods 


**1. push()**

* this method is used to add element at the end of array.

```js
        let marks = [75,80,95,65]
        marks.push(90)
        console.log(marks)          //  [75, 80, 95, 65, 90]
```

**2. pop()**

* used to remove the last element of the array.

```js
        let food = ["biriyani","maggie","fried rice","umpa"]

        food.pop();
        console.log(food)   // ['biriyani', 'maggie', 'fried rice']
```

**3. shift()**

* used to remove the element from the start.

```js
        let movies = ["leo","master","beast","jananayagan"]

        movies.shift()

        console.log(movies)   //   ['master', 'beast', 'jananayagan']
```


**4. unshift()**

* used to add element at the start.

```js
        let series = ["dark","12 monkeys","f.r.i.e.n.d.s"]

        series.unshift("money heist")

   console.log(series) //  ['money heist','dark','12 monkeys','f.r.i.e.n.d.s']
```

**5. indexOf()**

 *  this method is used to know the first occurance index of any given element of the array.

**6. lastIndexOf()**

 *  this method is used to know the last occurance index of any given element of the array.

 ```js
        let numbers = [50,10,20,40,30,10]

        console.log(numbers.indexOf(10))        // 1
        console.log(numbers.indexOf(15))       // -1

        console.log(numbers.lastIndexOf(10))   // 5

 ```

 **7. includes()**

 * used to check element is present or not in the array. 
 * it returns boolean (true/false)

 ```js
      console.log(numbers.includes(100))   // false
      console.log(numbers.includes(30))   // true
 ```

 **8. concat()**

 * used to combine/merge two or more than two arrays and it will return one new array.

 ```js
 
        let frontend = ["html","css","react"]
        let backend = ["node","express","mongodb"]

        let fullstack =  frontend.concat(backend)

        console.log(fullstack)  // ['html', 'css', 'react', 'node', 'express', 'mongodb']
 ```

 **9. join()**

 * used to convert any array into string.

 ```js
      let charArr = ['h','e','l','l','o']

      let str = charArr.join("")

      console.log(str)    // hello

      let words = ["we","love","javascript"]

       let sentence = words.join(" ")
       console.log(sentence)       // we love javascript
 ```

 **10. reverse()**

 * used to reverse the original array.

 ```js
        let arr3 = [1,2,3,4,5]

        arr3.reverse()

        console.log(arr3)   // [5,4,3,2,1]
 ```



**11. splice() method**

* this method is used to modify/change the original array.

* by using this method we can remove , replace and add the element in array.

* it can take 3 parameters (startIndex, deleteCount , replacementValue)

*eg : 1*
```js

   let arr4 = [10,20,30,40,50,60]

   arr4.splice(1,2)

  console.log(arr4)     // [10, 40, 50, 60]
```

*eg : 2*
```js

  let arr5 = [100,200,300,400,500,600]

  arr5.splice(2,2,700) 

  console.log(arr5)    // [100, 200, 700, 500, 600]
```

*eg : 3*
```js

    let arr6 = ["java","node","express","python"]

    arr6.splice(2,0,"javascript")

    console.log(arr6)  // ['java', 'node', 'javascript', 'express', 'python']
```

**12. slice()**

* it is used to extract some part of array. 
* it will not modify the original array. 
* it takes two parameters(startIndex, endIndex) but it does not include endIndex value.

```js
        let numbers = [10,20,30,40,50]

        console.log(numbers.slice(1,4))  // [20, 30, 40]
```

**13. flat()**

* The `flat()` method concatenates sub-array elements.

```js
const arr = [1, 2, [3, 4, [5, 6]]];
console.log(arr.flat()); 
// Output: [1, 2, 3, 4, [5, 6]]

```