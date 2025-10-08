let arr = [1, 9, 2, 4, 5 , 6, 7, 8, 3];
console.log(arr);

let x = arr.reduce(function(a, b){
    return a + b;
});
console.log(x);

let y = arr.reduce(function(a, b){
    return a - b;
});
console.log(y);

let z = arr.reduce(function(a, b){
    return a * b;
});
console.log(z);

let k = arr.reduce(function(a, b){
    return a / b;
});
console.log(k);