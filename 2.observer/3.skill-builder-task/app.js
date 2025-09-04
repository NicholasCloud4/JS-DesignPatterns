class LifecycleObserver {
    constructor() {
        this.observers = new Map();
    }

    subscribe(event, callback) {
        if (!this.observers.has(event)) {
            this.observers.set(event, []);
        }
        this.observers.get(event).push(callback);
    }

    notify(event, data) {
        if (this.observers.has(event)) {
            this.observers.get(event).forEach(callback => callback(data));
        }
    }
}

class Application {
    constructor() {
        this.lifecycleObserver = new LifecycleObserver();
        this.isRunning = false;
    }

    init() {
        this.lifecycleObserver.notify('ON_INIT', 'Application is initializing');
    }

    start() {

        this.isRunning = true;
        this.lifecycleObserver.notify('ON_START', 'Application is starting');

        setTimeout(() => {
            this.somethingRunning();
        }, 1000);  
    }

    somethingRunning() {
        this.isRunning = true;
        this.lifecycleObserver.notify('ON_RUN', 'Application is running');
        // Resume operations
        setTimeout(() => {
            this.shutdown();
        }, 1000);  // Shutdown after some runtime
    }

    shutdown() {
        this.isRunning = false; // some more shutdown logic
        this.lifecycleObserver.notify('ON_SHUTDOWN', 'Application is shutting down');
    }
}

class MyPluginAfterStartAndBeforeShutdown {
    constructor(application) {
        this.lifecycleObserver = application.lifecycleObserver;
    }

    myAction() {
        console.log('Plugin action executed');
    }

}


// Usage
const app = new Application();

// Logging observers for each event
app.lifecycleObserver.subscribe('ON_INIT', (event) => console.log(event));
app.lifecycleObserver.subscribe('ON_START', (event) => console.log(event));
app.lifecycleObserver.subscribe('ON_RUN', (event) => console.log(event));
app.lifecycleObserver.subscribe('ON_SHUTDOWN', (event) => console.log(event));



// Initialize the application (config, system checks, etc.)
app.init();


// start the application
app.start();



// TASK: 
// 1. refactor the application lifecycle observer to include the following events:
// - AFTER_START, BEFORE_SHUTDOWN
// 2. your plugin should subscribe to the AFTER_START and BEFORE_SHUTDOWN events, and run the myAction() method
