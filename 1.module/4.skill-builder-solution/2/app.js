import { CurrencyConverter } from './modules/CurrencyConverter.js';

CurrencyConverter.addRate("USD:EUR", 0.85);
console.log(CurrencyConverter.calculateConversion("USD:EUR", 100));  // Outputs: 85
CurrencyConverter.updateRate("USD:EUR", 0.86);
console.log(CurrencyConverter.calculateConversion("USD:EUR", 100));  // Outputs: 86
