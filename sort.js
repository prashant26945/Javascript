let a = [1, -9, -2, 7];
console.log(a);

a = a.sort((a,b) => a-b);
console.log(a);

a = a.sort((a,b) => b-a);
console.log(a);

a = a.sort((a,b) => Math.abs(a) - Math.abs(b));  // abs sort
console.log(a);

