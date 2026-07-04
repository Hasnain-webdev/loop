// // most common loops
// // for loop,while loop,do while loop
// // for each,for in,for out
// // map filter 
// // console.log("hello")
// for(let i=1;i<=100;i++)
// {
//     console.log("Hello World")
//     if(i%2==0)
//     {
//         console.log(i)
//     }
// }

// for(let i=1;i<100;i+=2)
// {
//     console.log(i)
// }

// // even & odd number finding
// for (let i=1;i<=100;i++)
// {
//     if(i%2==0)
//     {
//         console.log("Even Number",i)
//     }
//     else
//     {
//         console.log("Odd Number",i)
//     }
// }

// // Number Print
// for (let i=1;i<=100;i++)
// {
//     console.log(i)
// }
// // Reverse number
// for(let i = 100; i >= 1; i--){
//     console.log(i)
// }


// // Table
// table = 5
// for (let i=1;i<=10;i++)
// {
//     // console.log(table + " X " + i + " = " + table*i)
//     console.log(`${table} X ${i} = ${table*i}`)
// }

// // Pratice Question 

// // print number 1 to n
// for (let i=1;i<=100;i++)
// {
//     console.log(i)
// }

// // Print Even Number
// for(let i=2;i<=100;i++)
// {
//     if(i%2===0)
//     {
//         console.log(i)
//     }
// }

// // Sum of first 100 numbers
// let sum = 0;
// for(let i = 1 ; i <=100 ; i++)
// {
//     sum+=i
// }
//   console.log(sum)

// // Factorial of number
// let fact = 1
// for ( let i=1;i<=5;i++)
// {
//     fact*=i
// }
// console.log(fact)

// string print 
// let name = "Hasnain"
// let rev = ""
// // console.log(name[0])
// for(let i=0;i<=name.length-1;i++)
// {
//       rev+=name[i]  
// }
//    console.log(rev)


//string reverse
// let name = "Hasnain"
// let rev = ""
// // console.log(name[0])
// for(let i=name.length-1;i>=0;i--)
// {
//       rev+=name[i]  
// }
//    console.log(rev)


// plandrome check

// let name = "mam";
// let rev = ""
// for(let i=name.length-1;i>=0;i--)
// {
//     console.log(name[i])
//     rev+=name[i];
// }
// if(name===rev)
// {
//     console.log("Number is Plandrome")
// }
// else
// {
//     console.log("Number is Not PLandrome")
// }

//Break Statement
// for(let i=1;i<=5;i++)
// {
//     if(i===6)
//     break;
// console.log(i)
// }

// Continue Statement
// for(let i=1;i<=10;i++)
// {
//     if(i===5)
//     {
//         continue;
//     }
//     console.log(i)
// }

// Vowel Count
// let name = "jAvAscrIpt";
//     let count=0;
// for(let i=0;i<=name.length-1;i++){
//     let ch= name.toLowerCase();
//     if(ch[i]=="a"||ch[i]=="e"||ch[i]=="i"||ch[i]=="o"||ch[i]=="u")
//     {
//         count++;
//     }
// }
//  console.log(count);

//for in
//for of 
//for Each

//For in
// let product = "Hasnain";

// for(let index in name)
// {
//     console.log(index,name[index])
// }

// For of
// let products = "Shoes"
// for(let product of products)
// {
//     console.log(product)
// }

// For Each






//While Loop
// let i=1
// while (i<=9) {
//     console.log("Hello")
//     i++;
// }
 //Even&Odd Print
//  let i=1;
//  while(i<=10)
//  {
//     if(i%2===0)
//     {
//         console.log("Even Number",i)
//     }
//     else
//     {
//         console.log("Odd Number",i)
//     }
//     i++
//  }

//Factorial print
// let i=1
// let fact = 1
// while (i<=5) {
//     fact*=i;
//     i++
// }
// console.log(fact)

// Do-while Loop
// let i=1
// do {
//     console.log("Hello")
//     i++
//     } 
// while (i<=10);

// Prime number check
// let i=2
// do {
//     let count = 0
//     let j=1;
//     do {
//          if(i%j===0)
//     {
//         count++;
//     }
//     j++;
//     } while (j<=i);
//     if(count===2)
//     {
//         console.log("Prime Number",i)
//     }
//     i++
// } while (i<100);

// Table Print
// let table = 9;
// let i=1
// do {
//     console.log(`${table} X ${i} = ${table*i}`)
//     i++
// } while (i<=10);