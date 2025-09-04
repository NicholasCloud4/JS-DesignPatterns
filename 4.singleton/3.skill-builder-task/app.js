class UserSession {
    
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


console.log("component 1", session1.authToken); // Output: abc123

console.log('is identical?', session1 === session2); // currently returns false, creates multiple instances

// Task: Refactor the code to be a singleton. The singleton class should always return exactly same object upon creation,
// so that session1 and session2, even when called from different components will be exactly the same








