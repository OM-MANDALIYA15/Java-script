const obj = {
    name:"om",
    surname : "mandaliya"
}

for(let demo in obj)
{
    console.log(demo)
}
for(let demo1 in obj)
{
    console.log(`${demo1} : ${obj[demo1]}`)
}

let a = [1,2,3,4,5]
for(let b in a)
{
    console.log(b)
}
for(let c in a)
{
    console.log(`${c} : ${a[c]}`)
}
