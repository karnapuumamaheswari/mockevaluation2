let nums = [10, 3, 7, 20, 13, 2];
// map
let squares = nums.map(n => n*n);
// filter
let primes = nums.filter(n => {
    if(n<2) return false;
    for(let i=2;i<= Math.sqrt(n);i++){
        if(n%i === 0) return false;
    }
    return true;
}
);
// reduce
let sum = nums.reduce((a,b) => a+b,0);

// sort
let sortedDesc = nums.sort((a,b) => b-a);