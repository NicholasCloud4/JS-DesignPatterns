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

class AuthAdapter {
    constructor(newAuthService) {
        this.newAuthService = newAuthService;
    }

    login(username, password) {
        // Convert old format into the new expected format
        const credentials = { email: username, pass: password };
        return this.newAuthService.authenticate(credentials);
    }
}

const newAuth = new NewAuthService();
const adaptedAuth = new AuthAdapter(newAuth);
adaptedAuth.login("user2", "password");
