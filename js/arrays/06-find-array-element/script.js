function findElement(arr, num) {

  if (arr.includes(num)) {
    return arr.indexOf(num);
  } else {
    return -1;
  }
}

console.log(findElement([1, 2, 3, 4, 5], 3)); // 2

console.log(findElement([1, 2, 3, 4, 5], 6)); // -1
