const convertToCelsius = function(degreesInFahrenheit) {
  return (degreesInFahrenheit - 32) * (5/9); 
};

const convertToFahrenheit = function(degreesInCelsius) {
  return degreesInCelsius * (9/5) + 32; 
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
