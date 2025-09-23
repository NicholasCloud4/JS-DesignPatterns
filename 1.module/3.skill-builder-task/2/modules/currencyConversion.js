let rates = {};

export function addRate(currencyPair, rate) {
    rates[currencyPair] = rate;
}

export function updateRate(currencyPair, newRate) {
    if (rates.hasOwnProperty(currencyPair)) {
        rates[currencyPair] = newRate;
    }
}

export function calculateConversion(currencyPair, amount) {
    if (!rates.hasOwnProperty(currencyPair)) {
        console.log("Rate not found.");
        return null;
    }
    return amount * rates[currencyPair];
}