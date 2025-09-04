class TextEditor {
    constructor(mediator) {
        this.mediator = mediator;
        this.text = '';
    }

    updateText(newText) {
        this.text = newText;
        this.mediator.notify(this, 'textUpdated', this.text);
    }
}

class Preview {
    updatePreview(text) {
        console.log('Preview updated:', text);
    }
}

class SaveButton {
    enableSave() {
        console.log('Save button enabled');
    }
}

class DashboardMediator {
    constructor() {
        this.editor = null;
        this.preview = null;
        this.saveButton = null;
    }

    notify(sender, event, data) {
        if (sender === this.editor && event === 'textUpdated') {
            this.preview.updatePreview(data);
            this.saveButton.enableSave();
        }
    }
}


// Setup
const mediator = new DashboardMediator();
const preview = new Preview();
const saveButton = new SaveButton();
const editor = new TextEditor(mediator);

// Connect components to mediator
mediator.editor = editor;
mediator.preview = preview;
mediator.saveButton = saveButton;


editor.updateText('Skill Builder done');
