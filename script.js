let profiles = [
    {
        name:`Doston`,
        age:19,
        occupation:`front-end developer`
    },
    {
        name:`Constantin`,
        age:29,
        occupation:`front-end developer`
    },
    {
        name:`Dava`,
        age:24,
        occupation:`seller`
    },
    {
        name:`Damir`,
        age:33,
        occupation:`teacher`
    }
];

let OldAged = []
let youngsetrs = []
let ItDevelopers =[]
let others = []




for (const element of profiles) {
    if(element.age > 25 ) {
        OldAged.push(element.name)
    } else{
        youngsetrs.push(element.name)
    }

   if (element.occupation == `front-end developer`) {
    ItDevelopers.push(element.name)
   } else {
    others.push(element.name)
   }
    
}

console.log(OldAged)
console.log(youngsetrs)
console.log(ItDevelopers)
console.log(others)

