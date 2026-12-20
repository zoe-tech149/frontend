let arr = ["Bob", "Josh", "Alexander", "Rachel", "Jax"];

let newArr = [];

for (let i = 0; i < arr.length; i++) {

  let stringLength = arr[i].length;
  
  if (stringLength > 5) {
    newArr.push(arr[i]);
  }
  
}

console.log(newArr);