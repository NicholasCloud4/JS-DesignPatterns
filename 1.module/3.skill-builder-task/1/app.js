import { userAdminCreate, userAdminUpdate } from './modules/userOperations.js';
import { productCreate, productUpdate } from './modules/productOperations.js';


// Example usage
userAdminCreate({ name: 'Student', email: 'student@best.com' });
userAdminUpdate(1, { name: 'Student Best' });

productCreate({ name: 'Laptop', price: 1200 });
productUpdate(101, { price: 1100 });