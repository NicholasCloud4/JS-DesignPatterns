class Cart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    calculateTotal() {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}

class Inventory {
    constructor() {
        this.stock = { item1: 10, item2: 5 };
    }

    decreaseStock(item) {
        if (this.stock[item.name] > 0) {
            this.stock[item.name]--;
        }
    }
}

class Payment {
    constructor() {
        this.total = 0;
    }
    updateTotal(amount) {
        this.total = amount;
    }
}

const cart = new Cart();
const inventory = new Inventory();
const payment = new Payment();

cart.addItem({ name: 'item1', price: 100 });
inventory.decreaseStock({ name: 'item1' });
payment.updateTotal(cart.calculateTotal());



cart.addItem({ name: 'item2', price: 50 });
inventory.decreaseStock({ name: 'item2' });
payment.updateTotal(cart.calculateTotal());

console.log('Cart:', cart.items);
console.log('Inventory:', inventory.stock);
console.log('Payment:', payment.total);