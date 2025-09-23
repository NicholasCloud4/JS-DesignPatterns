// User operations
export function userAdminCreate(userData) { // instead of userCreate()
    console.log('Creating user:', userData);
}

export function userAdminUpdate(userId, userData) {
    console.log(`Updating user ${userId}:`, userData);
}

