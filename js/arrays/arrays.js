const numbers = [1, 2, 3, 4];

const sum = numbers.reduce((acc, num) => {
    return acc + num;
}, 0);

console.log(sum); // 10
console.log(numbers); // [1, 2, 3, 4] (original stays intact)
