// this is a keyword that refers to the current object.
// call() is a method that allows us to call a function and manually set the value of this.

// function setuser(username)
// {
//     this.username=username
// }
// function createuser(username,email,password)
// {
//     setuser.call(this,username)
//     this.email=email
//     this.password=password

// }

// const chai = new createuser("om","om@gmail.com","123")
//     console.log(chai) 


function name(){
    console.log(this.name);
}
const student = {
    name : "om"
}
const surname = {
    name : "mandaliya"
}
name.call(student)
name.call(surname)
