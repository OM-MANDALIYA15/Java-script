//Definition: The map() method creates a new array by performing an operation on every element of the original array.
// - It processes every element.
// - It returns a new array.
// - Original array remains unchanged.

const num = [1,2,4,5,6]
// const mynum = num.map( (num1) => num1+10)
// console.log(mynum)

const newnums = num
   .map( (num) => num * 10)
   .map( (num) => num + 1)
   .filter( (num) => num > 40)

   console.log(newnums)