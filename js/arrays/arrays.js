// Methods

let numbers = [40, 10, 30, 20, 50, 30, 10];

numbers.sort();

numbers.reverse();

let firstIndex = numbers.indexOf(30);

let lastIndex = numbers.lastIndexOf(10);

let hasHundred = numbers.includes(100);

console.log(numbers); // [50, 40, 30, 30, 20, 10, 10]
console.log(firstIndex); // 2
console.log(lastIndex); // 6
console.log(hasHundred); // false

