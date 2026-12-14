// const demo = {
//     name: "om",
//     surname : "mandaliya",

//     grret:function(){
//         console.log(this.name + " " + this.surname)
//     }
    
//       }

// // console.log(demo.grret())

// const one = demo.grret.bind(demo);
// one()


const name= {
    name:"om",
    surname:"mandaliya",

    demo:function()
 {
    console.log(this.name + " " + this.surname)
 }
}
console.log(name.demo())


const name1 = name.demo.bind(name)
console.log(name1)