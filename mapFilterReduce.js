function twice(ele){
    return 2*ele;
}

function square(ele){
    return ele*ele;
}

let arr = [1, -6, -3, 8];
console.log(arr);
let brr = arr.map(square);
console.log(brr);

let crr = arr.map(twice);
console.log(crr);