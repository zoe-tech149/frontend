function countP(text) {

  let pCounter = 0;

  for (const char of text) {

    if ("p".includes(char.toLowerCase())) {
      pCounter++;
    }
  }
  
  return pCounter;
}

