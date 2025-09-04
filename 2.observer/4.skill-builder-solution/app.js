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
        this.lifecycleObserver.notify('AFTER_START', 'After starting the application');
    }

    somethingRunning() {
        this.lifecycleObserver.notify('ON_RUN', 'Application is running');
        // Resume operations
        setTimeout(() => {
            this.shutdown();
        }, 1000);
    }

    shutdown() {
        this.lifecycleObserver.notify('BEFORE_SHUTDOWN', 'Before shutting down the application');
        this.isRunning = false; // some more shutdown logic
        this.lifecycleObserver.notify('ON_SHUTDOWN', 'Application is shutting down');
    }
}

class MyPluginAfterStartAndBeforeShutdown {
    constructor(application) {
        application.lifecycleObserver.subscribe('AFTER_START', () => this.myAction());
        application.lifecycleObserver.subscribe('BEFORE_SHUTDOWN', () => this.myAction());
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

// Plugin init
const myPlugin = new MyPluginAfterStartAndBeforeShutdown(app);

// Start the application
app.start();
