console.log('Task 1: Page Editor Mode Toggle');

class PageEditor {
    constructor() {
        this.setState(new ViewState(this));
    }
    setState(state) {
        this.state = state;
    }
    toggleMode() {
        this.state.toggleMode();
    }
    displayMode() {
        this.state.displayMode();
    }
}

class ViewState {
    constructor(editor) { this.editor = editor; }
    toggleMode() {
        this.editor.setState(new EditState(this.editor));
    }
    displayMode() {
        console.log('Editor is in view mode.');
    }
}

class EditState {
    constructor(editor) { this.editor = editor; }
    toggleMode() {
        this.editor.setState(new PreviewState(this.editor));
    }
    displayMode() {
        console.log('Editor is in edit mode.');
    }
}

class PreviewState {
    constructor(editor) { this.editor = editor; }
    toggleMode() {
        this.editor.setState(new ViewState(this.editor));
    }
    displayMode() {
        console.log('Editor is in preview mode.');
    }
}

const editor = new PageEditor();
editor.displayMode();
editor.toggleMode();
editor.displayMode();
editor.toggleMode();
editor.displayMode();


console.log('Task 2: CRM Lead Status');

class LeadState {
    constructor(lead) {
        this.lead = lead;
    }
    advanceStatus() {}
    getStatus() {}
}

class NewState extends LeadState {
    advanceStatus() {
        this.lead.setState(new ContactedState(this.lead));
    }
    getStatus() {
        console.log('Lead status is new.');
    }
}

class ContactedState extends LeadState {
    advanceStatus() {
        this.lead.setState(new QualifiedState(this.lead));
    }
    getStatus() {
        console.log('Lead status is contacted.');
    }
}

class QualifiedState extends LeadState {
    advanceStatus() {
        this.lead.setState(new ClosedState(this.lead));
    }
    getStatus() {
        console.log('Lead status is qualified.');
    }
}

class ClosedState extends LeadState {
    advanceStatus() {
        console.log('Lead is already closed.');
    }
    getStatus() {
        console.log('Lead status is closed.');
    }
}

class Lead {
    constructor() {
        this.state = new NewState(this);
    }

    setState(state) {
        this.state = state;
    }

    advanceStatus() {
        this.state.advanceStatus();
    }

    getStatus() {
        this.state.getStatus();
    }
}

const lead = new Lead();
lead.getStatus(); // Lead status is new.
lead.advanceStatus();
lead.getStatus(); // Lead status is contacted.
lead.advanceStatus();
lead.getStatus(); // Lead status is qualified.
lead.advanceStatus();
lead.getStatus(); // Lead status is closed.
lead.advanceStatus(); // Lead is already closed.