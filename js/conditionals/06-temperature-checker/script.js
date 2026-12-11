let temperature = 25;

let message = "";

if (temperature > 30) {
  message += "Too hot!"
}
if (temperature < 10) {
  message += "Too cold!"
}
if (temperature <= 30 && temperature >= 10) {
  message += "Just right!"
}

console.log(message); 