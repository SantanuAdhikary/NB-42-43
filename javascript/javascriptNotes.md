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