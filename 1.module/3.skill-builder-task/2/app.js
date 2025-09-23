import { addRate, updateRate, calculateConversion } from './modules/currencyConversion.js';

// Example usage:
addRate("USD:EUR", 0.85);
console.log(calculateConversion("USD:EUR", 100));  // Outputs: 85
updateRate("USD:EUR", 0.86);
console.log(calculateConversion("USD:EUR", 100));  // Outputs: 86
