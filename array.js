// array (collection of data in JavasCriPt)
// let marks = [45,76,42,88,54]
// for(let i=0;i<=marks.length-1;i++)
// {
// console.log(marks[i])
// }
// console.log(marks)

// let marks = [56,76,83,34,89]

// console.log(marks)

// reverse of array
// let marks = [45,76,42,88,54]
// for(let i=marks.length-1;i>=0;i--)
// {
//     console.log(marks[i])
// }

// let marks = [56,76,83,34,89]
// for(let mark of marks)
// {
//     console.log(mark)
// }

// let marks = [56,76,83,34,89]
// for(let mark in marks)
// {
//     console.log(mark,marks[mark])
// }

// let marks = [56,76,83,34,89]
// marks.forEach((mark) =>{
//     if(mark>80)
//     {
// console.log(mark)
//     }
// } )

// Map , Reduce , Filter

//Map
// let students = ["Ali","Ahmad","Raza","Saqib"]
// const newstudent = students.map(student=>{
//     return student
// })
// console.log(newstudent)

// let marks = [56,67,78,34,23]
// marks.map(mark=>{
//     if(mark>50)
//     {
//     console.log(mark)
//     }
// })

// marks.filter(mark=>
// {
//     if(mark>50)
//     {
//         console.log(mark)
//     }
// }
// )

// marks.filter(mark=>
// {
//     console.log(mark>60)
// }
// )

// const result = marks.filter(mark=>mark>50).map(mark=>console.log(mark))
// console.log(result)
// marks.map(mark=>console.log(mark))

//reduce
// let marks = [56,67,78,34,23]
// let result = marks.filter(mark=>mark>30).map(marks=>marks).reduce((acc,val)=>acc+val,0)
// console.log(result)

//push pop
//shift , unshift

// let marks = [56,67,78,34,23]
// marks.push(89)
// console.log(marks)

// marks.pop(45)
// console.log(marks)

// marks.shift(34)
// console.log(marks)

// marks.unshift(12)
// console.log(marks)

//find largest number 
// let marks = [56,67,78,34,23]
// let largest = marks[0]
// let result = marks.filter(mark=>mark>largest).map(mark=>mark)
// console.log(result)

//find even Number
// let marks = [56,67,78,34,23]
// let result = marks.filter(mark=>mark%2==0).map(mark=>mark)
// {
//     console.log(result)
// }

// let friends = ["Mehmood", "Usman", "Taimoor", "Ali", "Raza", "Ahmed"];
// let result = friends.filter(friend=>friend.charAt(0)==="M")
// console.log(result)

// let ages = [12, 18, 25, 15, 30, 17, 40];
// let result = ages.filter(age=>age>=18)
// console.log(result)

// let products = [
//     {name:"Mouse", price:500},
//     {name:"Keyboard", price:2000},
//     {name:"Monitor", price:25000},
//     {name:"USB", price:700}
// ];
// const result =  products.filter((product)=>product.price>1000).map((product)=>product.name)
// console.log(result)

let students = [
    {name:"Ali", marks:90},
    {name:"Ahmed", marks:45},
    {name:"Usman", marks:75},
    {name:"Raza", marks:30},
    {name:"Hamza", marks:85}
];
let result = students.filter(student=>student.marks>50).map((student)=>student.marks).reduce((acc,val)=>acc+val,0)
console.log(result)