class Page {
    constructor() {
        this.count = 0;
    }

    update() {
        this.count++;
        document.body.innerText = `Update #${this.count}`;
    }
}

class UpdatePageCommand {
    constructor(page) {
        this.page = page;
    }

    execute() {
        if (this.page.count === 2) return; // Prevent update after 2 calls, or some other condition
        this.page.update();
        // Add pause functionality
        // Add history
        // Log action to different server
    }
}

// Create Page and Command
const page = new Page();
const command = new UpdatePageCommand(page);

// Run update every 3 seconds
setInterval(() => command.execute(), 3000);
