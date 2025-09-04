// Comment out problems one by one, and practice on them

// Example 1:  Configuration Settings in an E-commerce Platform

class Config {
    constructor(settings) {
        this.settings = settings;
    }
}

const config1 = new Config({ currency: 'USD' });
const config2 = new Config({ currency: 'USD' });

console.log(config1 === config2); // false, multiple config instances




// Example 2: Cart Management in an E-commerce Platform
/*

class Cart {
    constructor() {
        this.items = [];
    }
}

const cart1 = new Cart();
const cart2 = new Cart();

cart1.items.push('product1');
console.log(cart2.items); // [], separate cart instances


// Example 3: Logger in a CRM System

class Logger {
    log(message) {
        console.log(message);
    }
}

const logger1 = new Logger();
const logger2 = new Logger();

logger1.log('Logging from logger1');
logger2.log('Logging from logger2');
*/