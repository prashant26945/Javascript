// objects is kind of like map/dictionary where we have "key-value" pairs
 
var details = ["Prashant", 22, 93, false];
details[0] = "Harsh";
console.log(details);

let x = {
    name: "Prashant",
    age:  22,
    percentage: 93, 
    isMarried: false,
};
// console.log(x);
// console.log(x.age);

// for (const key in x) {
//     if (!Object.hasOwn(x, key)) continue;   ### Iske neexhe wala likha code bhi same hai ###
//     console.log(key, x[key]);  
// }

// for (const key in x) {
//     if (!Object.hasOwn(x, key)) continue;
    
//     const element = x[key];
//     console.log(key, x[key]);
// }

for (const key in x) {
    console.log(key, x[key]);
}