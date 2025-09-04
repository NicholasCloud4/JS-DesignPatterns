class Page {
    constructor() {
        this.count = 0;
    }

    update() {
        this.count++;
        document.body.innerText = `Update #${this.count}`;
    }
}

const page = new Page();

// Implement the command design pattern, so that this call could have
// all benefits of the Command pattern, like:
//  turned off if needed, store the history of calls, log execution to another server...

// Note: you do not need to implement any of these, just have command call the page.update
setInterval(() => page.update(), 3000);




