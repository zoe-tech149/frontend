let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let newArr = [];

arr.forEach((number) => {
  if (number < 50 || number % 5 === 0) {
    newArr.push(number);
  }
})

console.log(newArr);

// [
//  1, 2, 3, 4,  5,
//  6, 7, 8, 9, 10
// ]