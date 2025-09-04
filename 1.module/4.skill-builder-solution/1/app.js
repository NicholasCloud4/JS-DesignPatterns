import * as UserAdmin from './modules/userAdmin.js';
import * as ProductAdmin from './modules/productsAdmin.js';

UserAdmin.create({ name: 'Student', email: 'student@best.com' });
UserAdmin.update(1, { name: 'Student Best' });

ProductAdmin.create({ name: 'Laptop', price: 1200 });
ProductAdmin.update(101, { price: 1100 });
