let numbers = [1, 2, 3, 4, 5];

let evenNumbers = numbers.filter(num => num % 2 === 0);

// new array
console.log(evenNumbers); // [ 2, 4]

// original array
console.log(numbers); // [ 1, 2, 3, 4, 5]
