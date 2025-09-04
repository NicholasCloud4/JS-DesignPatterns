console.log("Task 1");
// Task 1: finish the implementation of the UNDO functionality.
// hint: Use Object.assign as done in the execute()

class CommandManager {
    constructor(form) {
        this.form = form;
        this.history = [];
    }

    execute(newData) {
        const prevData = JSON.parse(JSON.stringify(this.form));

        this.history.push(prevData);

        Object.assign(this.form, newData);
    }

    undo() {
        if (this.history.length > 0) {
            Object.assign(this.form, this.history.pop());
        }
    }
}

// Usage
const form = { name: "", email: "" };
const manager = new CommandManager(form);
console.log(form);

manager.execute({ name: "Bruce" });
console.log(form);

manager.execute({ email: "bruce@cave.com" });
console.log(form);

manager.undo();
console.log('Undo:', form);

manager.undo();
console.log('Undo:', form);





console.log("Task 2, Queue commands");
// Task 2: process every queued request once the application comes online (2seconds after reload)
class ApiRequestCommand {
    constructor(url) {
        this.url = url;
    }

    execute() {
        console.log(`Fetching: ${this.url}`);
        setTimeout(() => console.log(`Response received from: ${this.url}`), 1000);
    }
}

class ApiRequestManager {
    constructor() {
        this.queue = [];
    }

    addRequest(command) {
        this.queue.push(command);
    }

    processRequests() {
        // TODO: execute each individual request
        this.queue.forEach(cmd => cmd.execute());
        this.queue = [];
    }
}

// Usage
console.log("we are offline, store all backend requests in the queue");
const apiRequestManager = new ApiRequestManager();
apiRequestManager.addRequest(new ApiRequestCommand("/users"));
apiRequestManager.addRequest(new ApiRequestCommand("/products"));

setTimeout(() => {
    console.log("we are online, processing requests...");
    apiRequestManager.processRequests();
}, 2000);

