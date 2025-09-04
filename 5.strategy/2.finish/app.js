class PaymentStrategy {
    constructor() {
        if (this.constructor === PaymentStrategy) {
            throw new Error('Abstract class cannot be initialized');
        }
    }

    pay() {
        throw new Error('Payment method not implemented');
    }

}

class CreditCardPayment extends PaymentStrategy {
    pay() {
        console.log('Processing payment with Credit Card...');
    }
}
class PayPalPayment extends PaymentStrategy{
    pay() {
        console.log('Processing payment with Paypal');
    }
}

class GooglePayment extends PaymentStrategy{
    pay() {
        console.log('Processing payment with Google');
    }
}

class ShoppingCart {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    checkout(paymentStrategy) {
        paymentStrategy.pay();
    }
}

// Usage
const cart = new ShoppingCart();
cart.addItem({ name: 'Laptop', price: 1200 });

const paymentStrategy = new CreditCardPayment();
// const paymentStrategy = new PayPalPayment();
// const paymentStrategy = new GooglePayment();

cart.checkout(paymentStrategy );
// cart.checkout('paypal');
// cart.checkout('googlePay');