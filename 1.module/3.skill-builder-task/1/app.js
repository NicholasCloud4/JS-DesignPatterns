// User operations
function userAdminCreate(userData) { // instead od userCreate()
    console.log('Creating user:', userData);
}

function userAdminUpdate(userId, userData) {
    console.log(`Updating user ${userId}:`, userData);
}


// Product operations
function productCreate(productData) {
    console.log('Creating product:', productData);
}

function productUpdate(productId, productData) {
    console.log(`Updating product ${productId}:`, productData);
}


// Example usage
userAdminCreate({ name: 'Student', email: 'student@best.com' });
userAdminUpdate(1, { name: 'Student Best' });

productCreate({ name: 'Laptop', price: 1200 });
productUpdate(101, { price: 1100 });