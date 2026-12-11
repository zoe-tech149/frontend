console.log("Welcome to FizzBuzz!");

function fizzBuzz(num) {

  if (num % 3 === 0 && num % 7 === 0) {
    return "FizzBuzz";
  } else if (num % 3 === 0) {
    return "Fizz"
  } else if (num % 7 === 0) {
    return "Buzz"
  } else {
    return String(num);
  }
}

console.log(fizzBuzz(3));