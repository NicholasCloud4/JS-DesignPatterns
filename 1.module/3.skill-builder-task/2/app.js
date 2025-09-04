let rates = {};

function addRate(currencyPair, rate) {
    rates[currencyPair] = rate;
}

function updateRate(currencyPair, newRate) {
    if (rates.hasOwnProperty(currencyPair)) {
        rates[currencyPair] = newRate;
    }
}

function calculateConversion(currencyPair, amount) {
    if (!rates.hasOwnProperty(currencyPair)) {
        console.log("Rate not found.");
        return null;
    }
    return amount * rates[currencyPair];
}

// Example usage:
addRate("USD:EUR", 0.85);
console.log(calculateConversion("USD:EUR", 100));  // Outputs: 85
updateRate("USD:EUR", 0.86);
console.log(calculateConversion("USD:EUR", 100));  // Outputs: 86
