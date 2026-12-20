function countP(text) {

  let pCounter = 0;

  for (const char of text) {

    if (char.toLowerCase() === "p") {
      pCounter++;
    }
  }
  
  return pCounter;
}

console.log(countP("apple pie"));


