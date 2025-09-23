var orderData = {
    orderId: 101,
    name: "Nicholas",
    items: []
};

export const orderModule = {
    create: function (customerId, cartDetails) {
        console.log(`Order created for customer ${customerId} with items ${cartDetails}`);
    },

    process: function (orderId, paymentDetails) {
        console.log(`Payment processed for order ${orderId}`);
        return true;
    },

    update: function (orderId, status) {
        console.log(`Order ${orderId} status updated to ${status}`);
    },

    getOrderData() {
        return { ...orderData };
    }

}

