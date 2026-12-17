// Methods

let colors = ["red", "blue", "green"];

colors.push("yellow");

let removedColor = colors.shift();

colors.unshift("purple");

let lastColor = colors.pop();

console.log(colors); // ['purple',blue', 'green']
console.log(removedColor); // red
console.log(lastColor); // yellow

