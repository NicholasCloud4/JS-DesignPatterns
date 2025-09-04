console.log('Task 1: Page Editor Mode Toggle.');
class PageEditor {
    constructor() {
        this.mode = 'view';
    }

    toggleMode() {
        if (this.mode === 'view') {
            this.mode = 'edit';
        } else if (this.mode === 'edit') {
            this.mode = 'preview';
        } else if (this.mode === 'preview') {
            this.mode = 'view';
        }
    }

    displayMode() {
        console.log(`Editor is in ${this.mode} mode.`);
    }
}
// Task: Make each mode a class, with its own methods for toggling and displaying the mode.

const editor = new PageEditor();
editor.displayMode();
editor.toggleMode();
editor.displayMode();
editor.toggleMode();
editor.displayMode();


console.log('Task 2: CRM Lead Status');

class Lead {
    constructor() {
        this.status = 'new';
    }

    advanceStatus() {
        if (this.status === 'new') {
            this.status = 'contacted';
        } else if (this.status === 'contacted') {
            this.status = 'qualified';
        } else if (this.status === 'qualified') {
            this.status = 'closed';
        } else {
            console.log('Lead is already closed.');
        }
    }

    getStatus() {
        console.log(`Lead status is ${this.status}.`);
    }
}

// Task: Make each status a class, with its own methods for advancing and displaying the status.

const lead = new Lead();
lead.getStatus();
lead.advanceStatus();
lead.getStatus();
lead.advanceStatus();
lead.getStatus();
lead.advanceStatus();
lead.getStatus();
lead.advanceStatus();