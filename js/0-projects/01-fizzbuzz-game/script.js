let num = 3;

console.log("Welcome to FizzBuzz!");

function fizzBuzz(number) {
  
    let result = "";
  
    if (number % 3 === 0) {
        result += "Fizz";
    }
    if (number % 7 === 0) {
        result += "Buzz";
    }
    if (result === "") {
        result = String(number);
        if (result.includes("3")) {
            result = "Almost Fizz"
        }
    }
  
    return result;
}

for (let i = 1; i <= num; i++) {
    console.log(fizzBuzz(i));
}

