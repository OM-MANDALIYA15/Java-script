// IIFE (Immediately Invoked Function Expression.)
// It is a function that is created and executed immediately, without calling it separately later.

// Names IIFE
(function hello()
{
    console.log("hello")
})();

(function world()
{
    console.log("world")
})();

(() =>{
    console.log("Using Arrow Function")
})();

//Unnamed IIFE with parameter
((name) => {
    console.log(`my name is ${name} `)
})('om');

