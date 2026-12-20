function getMiddleSlice(arr) {
  
  let middleIndex = Math.floor(arr.length / 2);

  if (arr.length % 2 === 0) {
    return arr.slice(middleIndex - 1, middleIndex + 1);
  } else {
    return arr.slice(middleIndex - 1, middleIndex + 2);
  }
}

// Test 1: Odd-length array
console.log(getMiddleSlice([5, 10, 15, 20, 25, 30, 35]));
// [ 15, 20, 25 ]

// Test 2: Even-length array
console.log(getMiddleSlice([10, 20, 30, 40, 50, 60]));
// [ 30, 40 ]