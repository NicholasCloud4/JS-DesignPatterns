
export const shippingModule = {

    process: function(orderId, status) {
        console.log(`Shipping status for ${orderId} updated to ${status}`);
        // Logic to update the shipping status
    },

    update: function (orderId) {
        console.log(`Tracking shipment ${orderId}`);
        // Logic to track the shipment
    }

}