function create(customerId, cartDetails) {
    console.log(`Order created for customer ${customerId} with items ${cartDetails}`);
}

function process(orderId, paymentDetails) {
    console.log(`Payment processed for order ${orderId}`);
    return true;
}

function update(orderId, status) {
    console.log(`Order ${orderId} status updated to ${status}`);
}


// Usage of global functions
create(1, '2x jeans, 1x t-shirt'); // imagine more complex details here

if (process(101, { amount: 100, method: 'credit card' })) {
    update(101, 'Paid');
}







function process(orderId, status) {
    console.log(`Shipping status for ${orderId} updated to ${status}`);
    // Logic to update the shipping status
}

function update(orderId) {
    console.log(`Tracking shipment ${orderId}`);
    // Logic to track the shipment
}

process(101, 'Shipped');
