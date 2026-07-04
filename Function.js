// console.log("Hello World")

// function sayhello()
// {
//     console.log("Hello World")
// }
// sayhello();

//calculator through Function
// let num1,num2,op
// function input()
// {
//     num1=Number(prompt("Enter First Number"))
//     num2=Number(prompt("Enter Second Number"))
//     op=prompt("Enter Operator")
// }
// function output()
// {
//     if(op==="+")
//     {
//         console.log(num1+num2)
//     }
//     else if(op==="-")
//     {
//         console.log(num1-num2)
//     }
//     else if(op==="*")
//     {
//         console.log(num1*num2)
//     }
//     else if(op==="/")
//     {
//         console.log(num1/num2)
//     }
//     else if(op==="%")
//     {
//         console.log(num1%num2)
//     }
// }
// input();
// output();


// Table Printing
// function tableprint(table,limit)
// {
//     {
//     for(let i=1;i<=limit;i++)
//     {
//         console.log(`${table} ${"X"} ${i} = ${table*i}`)
//     }
// }
// }
// console.log("Table of 9")
// tableprint(9,15)
// console.log("Table of 13")
// tableprint(13,9)
// console.log("Table of 5")
// tableprint(5,17)

// Method Of Function
// // Function Declaration & calling 
// function greeting()
// {
//     console.log("Hello")
// }
// greeting() //Function Calling
// greeting();
// greeting()
// greeting()

//Function With Parameters
// function calculator(name) //[parameter receive]
// {
//     console.log("Hello " + name)
// }
// calculator("Hasnain")  //argument pass

// Function with Multiple Parameters
// function add(n1,n2)
// {
//     console.log("Sum of numbers :",n1+n2)
// }
// add(5,6)
// add(8,9)
// add(2,4)

// Return Function
// function add(n1,n2)
// {               
//     return n1+n2
// }
// result=add(5,6)
// console.log(result)
// result=add(8,9)
// console.log(result)
// result=add(2,4)
// console.log(result)

// diff b/w console.log and return
// function add(a, b){
// console.log(a + b);
// return a+b;
// }
// let result = add(5, 3);
// console.log(result);

//Function  Expresssion
// const greet = function(num)
// {
//     let isprime=true
//     for(let i=2;i<num;i++)
//     {
//         if(num%i==0)
//         {
//             isprime=false
//             break;
//         }
//     }
//        if(isprime)
//         {
//             console.log("is Prime")
//         }
//          else{
//             console.log("Is not prime")
//         }
// }
// greet(20)
// greet(2)

//Arrow Function
// let greeting = (a,b) => a+b
// {
//     console.log()
// }
// (4,5)

//Function With Default Parameters

// function greet(name="hasnain")
// {
//     console.log(name)
// }
// greet("ali")
// greet()

// // Anonymous Function(without name is anonymous function function call through outer function lie settimeout)
// setTimeout((a,b) => {
//     console.log(a+b)
// },5000,5,6);    //delay + function call

// IIFE Function (immedietely invoked Function Expression)
//immedietly call
// (function(a,b){
//     console.log("sum", a+b)
// }
// )(4,5)

// local Scope 
// function inner()
// {
//     let x=10;
//     console.log(x)
// }
// inner()
// console.log(x)  //Reference Eroor

// Global Scope
// let x=10;
// function inner(x)
// {
//     console.log(x)
// }
// inner(10)
// console.log(x)

// Nested Function
// function outer()
// {
//     console.log("Outer Function")
//     function inner()
//     {
//     console.log("Inner Function")    
//     }
//     inner();

// }
// outer();

// Pratice Question
// Even & odd check
// function check(start,end)
// {
//     for(let i=start ;i<=end; i++)
//     {
//         if(i%2===0)
//         {
//             console.log("Even Number",i)
//         }
//         else
//         {
//             console.log("Odd Number",i)
//         }
//     }
// }
// check(2,100)

// Check Factorial
// function factcheck(f)
// {
//     let fact = 1;
//     for(let i=1;i<=f;i++)
//     {
//         fact*=i;
//     }
//     console.log("Factorial",fact)
// }
// factcheck(6)

//reverse string
// function display(name)
// {
//     let rev = "";
//     for(let i=name.length-1;i>=0;i--)
//     {
//         let ch = name.toLowerCase()
//         rev+=ch[i]
//     }
//     console.log(rev)
// }
// display("HasNain")

// string print
// display("ali")
// function display(name)
// {
//     let rev = "";
//     for(let i=0;i<=name.length-1;i++)
//     {
//         console.log(name[i])
//     }
// }
// display("ali")

// First character capital
// const firstchcapital = (str) =>
// {
//     console.log(str[0].toLowerCase() + str.slice(1))
// }
// firstchcapital("Hasnain")

// Plandrome Check

// let check = (name) =>
// {
//     let rev=""
//     for(let i=name.length-1;i>=0;i--)
//     {
//         console.log(name[i])
//         rev+=name[i]
//     }
//     if(name === rev)
//     {
//         console.log("Plandrome")
//     }
//     else{
//         console.log("Not Plandrome")
//     }
// }
// check("mam");