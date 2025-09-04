class UserSession {
    static instance = null;
    
    constructor() {
        if (UserSession.instance) {
            return UserSession.instance;
        }
        return UserSession.instance = this;
    }
    setToken(authToken){
        this.authToken = authToken;
    }
}

// Component 1
const session1 = new UserSession();
session1.setToken("abc123")
console.log("component 1", session1.authToken); // Output: abc123

// Component 2
const session2 = new UserSession();
session2.setToken("xyz789")
console.log("component 2", session2.authToken); // Output: xyz789


console.log("component 1", session1.authToken); // Now its Output is: xyz789

console.log('is identical?', session1 === session2); // Output: true
