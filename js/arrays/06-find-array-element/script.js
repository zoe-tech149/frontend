function findElement(arr, num) {
  let hasNumber = arr.includes(num);

  if (hasNumber === true) {
    return arr.indexOf(num);
  } else {
    return -1
  }
}
