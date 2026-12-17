function processArray(arr) {

  arr.pop();

  arr.push(10);

  if(arr.includes(5)) {
    arr[arr.indexOf(5)] = 50;
  }

  arr.reverse();

  return arr;
  
}

console.log(processArray([1, 2, 3, 4, 5, 6]));