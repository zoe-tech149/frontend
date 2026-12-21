let numbers = [1, 2, 3, 4, 5];
let removed = numbers.splice(2, 2, 6, 7);

console.log(numbers); // Output: [1, 2, 6, 7, 5]

console.log(removed); // Output: [3, 4]