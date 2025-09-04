class Mediator {
    constructor() {
        this.cart = new Cart();
        this.inventory = new Inventory();
        this.payment = new Payment();
    }
    addItemToCart(item) {
        this.cart.addItem(item);
        this.inventory.decreaseStock(item);
        this.payment.updateTotal(this.cart.calculateTotal());
    }

    removeItemFromCart(item) {

    }
}






class Cart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    removeItem(item) {
        this.items.splice(this.items.indexOf(item), 1);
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


const mediator = new Mediator();
mediator.addItemToCart({ name: 'item1', price: 100 })
mediator.addItemToCart({ name: 'item2', price: 50 });


console.log(mediator.cart.items);
console.log('Inventory stock:', mediator.inventory.stock);
console.log('Payment total:', mediator.payment.total);


// const cart = new Cart();
// const inventory = new Inventory();
// const payment = new Payment();





// console.log('Cart:', cart.items);
// console.log('Inventory:', inventory.stock);
// console.log('Payment:', payment.total);