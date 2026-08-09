const user = {
    name : "om",
    id : 32,

    welcomemsg : function()
    {
        console.log(`${this.name} , welcome to website`)
        // console.log(this)
    }
}
// user.welcomemsg()
// user.name = "hello"
// user.welcomemsg()
// console.log(this) // Empty object

// function one()
// {
//     console.log(this)
// }
// one()

// const two = function()
// {
//     let uname = "hello"
//     console.log(this.uname)
// }
// two()


// const two = () => {
//     let name = "om"
//     console.log(this.name)
// }
// two()

// Explicit function means require of return keyword
// const addtwo = (n1 , n2) =>
// {
//     return n1 +  n2
// }

// Implicit return means do not need of return keyword

// const addtwo = (n1 , n2) =>  n1 +  n2 // it is called implicit return in this do not need of parenthesses

// const addtwo = (n1 , n2) =>  (n1 +  n2) 

const addtwo = (n1 , n2) =>  ({"name" : "om"})
console.log(addtwo(7,2))
