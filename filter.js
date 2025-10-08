// filter out elements

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(arr);

// arr = arr.filter(function(ele){
//     if((ele % 2) != 0) return true;
//     else return false;
// });

arr = arr.filter((ele) =>{
    if((ele % 2) != 0) return true;
    else return false;
});
console.log(arr);