let profiles = [
    {
        name:`Doston`,
        age:19,
        occupation:`front-end developer`
    },
    {
        name:`Constantin`,
        age:29,
        occupation:`Web-designer`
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
    },
];

let OldAged = []
let youngsetrs = []


// for ( let array of profiles) {
//     if(array.age > 25 ) {
//         old_aged.push(array)
//     }
// }

for (const element of profiles) {
    if(element.age > 25 ) {
        OldAged.push(element.name)
    } else{
        youngsetrs.push(element.name)
    }

    switch (key) {
        case value:
            
            break;
    
        default:
            break;
    }
    
}

console.log(OldAged)
console.log(youngsetrs)

