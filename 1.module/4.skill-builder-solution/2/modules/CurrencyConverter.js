let rates = {};

export const CurrencyConverter = {
    addRate(currencyPair, rate) {
        rates[currencyPair] = rate;
    },

    updateRate(currencyPair, newRate) {
        if (rates.hasOwnProperty(currencyPair)) {
            rates[currencyPair] = newRate;
        } else {
            console.log("Currency pair does not exist.");
        }
    },

    calculateConversion(currencyPair, amount) {
        if (!rates.hasOwnProperty(currencyPair)) {
            console.log("Rate not found.");
            return null;
        }
        return amount * rates[currencyPair];
    }
};