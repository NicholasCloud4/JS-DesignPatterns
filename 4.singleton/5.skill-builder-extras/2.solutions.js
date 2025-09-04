// Example 1

class SingletonConfig {
    constructor(settings) {
        if (SingletonConfig.instance) {
            return SingletonConfig.instance;
        }
        this.settings = settings;
        SingletonConfig.instance = this;
    }
}

const singletonConfig1 = new SingletonConfig({ currency: 'USD' });
const singletonConfig2 = new SingletonConfig({ currency: 'USD' });

console.log(singletonConfig1 === singletonConfig2); // true, single configuration instance





// example 2
class SingletonCart {
    constructor() {
        if (SingletonCart.instance) {
            return SingletonCart.instance;
        }
        this.items = [];
        SingletonCart.instance = this;
    }
}

const singletonCart1 = new SingletonCart();
const singletonCart2 = new SingletonCart();

singletonCart1.items.push('product1');
console.log(singletonCart2.items); // ['product1'], shared cart instance




// Example 3

class SingletonLogger {
    constructor() {
        if (SingletonLogger.instance) {
            return SingletonLogger.instance;
        }
        SingletonLogger.instance = this;
    }
    log(message) {
        console.log(message);
    }

}

const singletonLogger1 = new SingletonLogger();
const singletonLogger2 = new SingletonLogger();

singletonLogger1.log('Logging from singletonLogger1');
singletonLogger2.log('Logging from singletonLogger2'); // Same instance logs both messages


console.log(singletonLogger1 === singletonLogger2); // Same instance