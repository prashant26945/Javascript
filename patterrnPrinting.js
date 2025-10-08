n = 6;

// Right Triangle
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);
}


// Inverted Right Triangle
for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += "*";
    }
    console.log(row);
}


//  Pyramid
for (let i = 1; i <= n; i++) {
    let row = " ".repeat(n - i) + "*".repeat(2 * i - 1);
    console.log(row);
}