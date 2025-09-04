class ShoppingCart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    checkout(paymentMethod) {
        console.log('Paying with ' + paymentMethod);
    }
}

// Usage
const cart = new ShoppingCart();
cart.addItem({ name: 'Laptop', price: 1200 });

cart.checkout('creditCard');
// cart.checkout('paypal');
// cart.checkout('googlePay');