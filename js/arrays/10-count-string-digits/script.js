function countDigits(str) {

  let digits = 0;

  for (const char of str) {

    if (char === "0" || char === "1" || char === "2" || char === "3" || char === "4" || char === "5" || char === "6" || char === "7" || char === "8" || char === "9") {
      digits++;
    }
  }

  return digits;
}

console.log(countDigits("hello123world"));

