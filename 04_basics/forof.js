// for of loop
// In JavaScript, the for...of loop is used to iterate directly over the values of iterable objects—such as Arrays, Strings, Maps, Sets, and DOM NodeLists.
// ["" , "", ""]
let num = [1,2,3,4,5]
let num1 = {
    name:"om"
};
let num2 = "om mandaliya"
for(const i of num)
{
    // console.log(i);
}
for(const j of num2)
{
    // console.log(`name is ${j}`)
}

//Maps
const map  = new Map()
map.set(1,"om")
map.set(2,"Akshar")
// map.set(2,"om") // Map does not allow the duplicate key...

// console.log(map)

for(const [key,value] of map)
{
    console.log(key,':' ,value)
}

const myobj = {
    'name':'om'
};
// // console.log(myobj)
// for(const name1 of myobj) object is not iterable in for of loop
// {
//     console.log(name1)
// }

