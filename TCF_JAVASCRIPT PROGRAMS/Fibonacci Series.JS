function fibonacci(n) {
    let a = 0, b = 1;
    for(let i=0; i<n; i++) {
        console.log(a);
        [a, b] = [b, a+b];
    }
}

fibonacci(7); // 0 1 1 2 3 5 8
