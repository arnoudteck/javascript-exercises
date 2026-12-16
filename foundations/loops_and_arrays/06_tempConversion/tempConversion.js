const convertToCelsius = function(degreesInFahrenheit) {
  const resultInCelsius = (degreesInFahrenheit - 32) * (5/9); 
  const roundedResult = Math.round(resultInCelsius * 10) /10;

  return roundedResult; 
};

const convertToFahrenheit = function(degreesInCelsius) {
  const resultInFahrenheit = degreesInCelsius * (9/5) + 32;
  const roundedResult = Math.round(resultInFahrenheit * 10) /10;

  return  roundedResult;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
