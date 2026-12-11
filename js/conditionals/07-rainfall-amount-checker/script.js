let rainfall = 53;
let rainCondition = "unset";

if (rainfall < 1) {
  rainCondition = "Dry";
}
if ( 1 <= rainfall <= 10) {
  rainCondition = "Light Rain"
}
if (11 <= rainfall <= 50) {
  rainCondition = "Moderate Rain"
}
if (rainfall > 50) {
  rainCondition = "Heavy Rain"
}

console.log(rainCondition);