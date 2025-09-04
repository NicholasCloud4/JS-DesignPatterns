class APIService {
    request(url) {
        console.log('Calling the backend');
        return `Sample backend data`;
    }
}

class LoggingAPIService {
    // TODO: add the API service trough constructor

    request(url) {
        console.log(`LOG: Request made to ${url}`);
        // TODO: Call the original request method correctly
    }
}

class CachingAPIService {
    constructor() {
        // TODO: add the API service trough constructor
        this.cache = {};
    }

    request(url) {
        if (this.cache[url]) {
            console.log(`CACHE HIT: Returning cached data for ${url}`);
            return this.cache[url];
        }
        // TODO: Call the original request method correctly and store the result
        // into the this.cache[url] variable
    }
}

let api = new APIService();


// Task 1: adapt Logging, and CachingAPIService methods to work as decorators
// Task 2: wrap the APIService with two decorators, and call it twice bellow



console.log('1. call');
console.log('Backend returned:', api.request("https://example.com/data")); // Should log and fetch
console.log('2. call');
console.log('Backend returned:', api.request("https://example.com/data")); // Should log and return cached data
