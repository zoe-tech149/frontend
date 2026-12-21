let text = "apple,banana,orange";
let result = text.split(",");
console.log(result); 
// Output: ["apple", "banana", "orange"]

let limited = text.split(",", 2);
console.log(limited);
// Output: ["apple", "banana"]