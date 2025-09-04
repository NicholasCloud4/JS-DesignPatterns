class APIService {
    request(url) {
        console.log('Calling the backend');
        return `Sample backend data`;
    }
}

class LoggingAPIService {
    constructor(apiService) {
        this.apiService = apiService;
    }

    request(url) {
        console.log(`LOG: Request made to ${url}`);
        return this.apiService.request(url);
    }
}

// Caching Decorator (Wraps APIService)
class CachingAPIService {
    constructor(apiService) {
        this.apiService = apiService;
        this.cache = {};
    }

    request(url) {
        if (this.cache[url]) {
            console.log(`CACHE HIT: Returning cached data for ${url}`);
            return this.cache[url];
        }
        const data = this.apiService.request(url);
        this.cache[url] = data;
        return data;
    }
}

// Usage
let api = new APIService();
api = new LoggingAPIService(api); // Wrap with logging
api = new CachingAPIService(api); // Wrap with caching

console.log('1. call');
console.log('Backend returned:', api.request("https://example.com/data")); // Should log and fetch
console.log('2. call');
console.log('Backend returned:', api.request("https://example.com/data")); // Should log and return cached data





