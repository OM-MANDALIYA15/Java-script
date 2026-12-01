// The filter() method creates a new array containing only those elements that satisfy a given condition.
// It checks every element.
// If the condition is true, the element is included.
// If the condition is false, the element is excluded.

const a = [1,2,3,4,5,6,7,8]
// let b = a.filter( (nums) => nums % 3 == 0)
// console.log(b)

// let c = a.filter( (demo) => demo * 2 == 6)
// console.log(c)

// let d = a.filter( (count) => {
//     return count > 4
// })
// console.log(d)

// const nums = []
// a.forEach( (num) =>
// {
//     if(num > 4)
//     {
//         nums.push(num)
//     }
// })
// console.log(nums)

const students = [
    { name: "Om", marks: 85 },
    { name: "Rahul", marks: 32 },
    { name: "Amit", marks: 65 },
    { name: "Jay", marks: 28 },
    { name: "Krish", marks: 90 }
];
let total = students.filter( (count) => count.name === "Om")
console.log(total)

let total1 = students.filter( (user) => {
    return user.marks >= 65
})
console.log(total1)