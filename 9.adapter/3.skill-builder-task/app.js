class MyAuthService {
    login(username, password) {
        console.log(username + ' authenticated');
        return true;
    }
}


const oldAuth = new MyAuthService();
oldAuth.login("user1", "password123");



class NewAuthService {
    authenticate(credentials) {
        // credentials is an object: { email, pass }
        console.log(credentials.email + ' authenticated');
        return true;
    }
}

// Task: Create an adapter to make NewAuthService compatible with existing MyAuthService
// adaptedAuth.login("user2", "password");













