let celsius = 10; // température en Celsius

function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}

console.log(celsiusToFahrenheit(10) + "°F");

module.exports = { celsiusToFahrenheit };