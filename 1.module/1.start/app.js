function createOrder(customerId, cartDetails) {
    console.log(`Order created for customer ${customerId} with items ${cartDetails}`);
}

function processOrder(orderId, paymentDetails) {
    console.log(`Payment processed for order ${orderId}`);
    return true;
}

function updateOrder(orderId, status) {
    console.log(`Order ${orderId} status updated to ${status}`);
}


// Usage of global functions
createOrder(1, '2x jeans, 1x t-shirt'); // imagine more complex details here

if (processOrder(101, { amount: 100, method: 'credit card' })) {
    updateOrder(101, 'Paid');
}







function processShipment(orderId, status) {
    console.log(`Shipping status for ${orderId} updated to ${status}`);
    // Logic to update the shipping status
}

function updateShipment(orderId) {
    console.log(`Tracking shipment ${orderId}`);
    // Logic to track the shipment
}

processShipment(101, 'Shipped');
