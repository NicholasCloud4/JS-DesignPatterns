import { orderModule } from "./modules/order.js";
import { shippingModule } from "./modules/shipping.js";

// Usage of global functions
orderModule.create(1, '2x jeans, 1x t-shirt'); // imagine more complex details here

if (orderModule.process(101, { amount: 100, method: 'credit card' })) {
    orderModule.update(101, 'Paid');
}



shippingModule.process(101, 'Shipped');
shippingModule.update(101, 'Shipping');


var orderData = orderModule.getOrderData();
orderData.name = null;
console.log(orderData);


// keeping the order data private
var orderData2 = orderModule.getOrderData();
console.log(orderData2);