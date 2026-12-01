// Definition: The reduce() method reduces all array elements into a single value.

// It is commonly used for:
// - Sum of numbers.
// - Product of numbers.
// - Finding totals.
// - Calculating maximum or minimum.

const mynums = [1,2,3]
// const num = mynums.reduce(function (acc,currval){
//     console.log(acc,currval)
//     return acc + currval;
// },7)


const num = mynums.reduce( (acc,curr) => acc + curr , 0)
// console.log(num)

const object = [{
    price : 3999,
    name:'om'
},
{
    price : 3999,
    name:'om'
},{
    price : 3999,
    name:'om'
}];
// console.log(object)

const cart  = object.reduce( (acc,item) => acc + item.price , 0)
console.log(cart)