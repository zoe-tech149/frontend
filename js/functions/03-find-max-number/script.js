function  findMax (n1, n2, n3) {
  if(n1 >= n2 && n1 >= n3) {
    return n1;
  } else if (n2 >= n1 && n2 >= n3){
    return n2;
  } else {
    return n3;
  }
}

let maxNumber = findMax(3, 5, 2);
console.log(maxNumber);

