class Order {
    constructor() {
        this.paid = false;
        this.shipped = false;
    }

    shipOrder() {
        if (this.paid) {
            this.shipped = true;
            console.log('Order shipped.');
        } else {
            console.log('Cannot ship. Order is still pending.');
        }
    }
}


const order = new Order();
order.paid = true;
order.shipOrder();


// Task: add a new state called "packaged", before the order is shipped