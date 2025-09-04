class Order {
    constructor() {
        this.state = new PaidState(this);
    }

    shipOrder() {
        this.state.shipOrder();
    }
    package() {
        this.state.package();
    }
}


class PackagedState {
    shipOrder(){
        console.log('Order shipped successfully (from the Packaged state).');
    }
}


class PaidState {
    constructor(order) {
        this.order = order;
    }

    package(){
        console.log('Order packaged (from Paid state).');
        this.order.state = new PackagedState();
    }

    shipOrder() {
        console.log('Cannot ship. Order not packaged, it is still in the Paid State.');
    }
}


const order = new Order(); // starting from Paid
console.log('Starting state', order.state);

order.package(); // state changes to Packaged
console.log('Starting state', order.state);

order.shipOrder();


// Task: add a new state called "packaged",
// before the order is shipped















