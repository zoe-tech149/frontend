function swapEnds(arr) {

  let firstElement = arr.shift();
  let lastElement = arr.pop();

  arr.unshift(lastElement);
  arr.push(firstElement);

  return arr;
  
}

console.log(swapEnds([1, 2, 3, 4]));
