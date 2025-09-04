class TextEditor {
    constructor(preview, saveButton) {
        this.text = '';
        this.preview = preview;
        this.saveButton = saveButton;
    }
    updateText(newText) {
        this.text = newText;
        this.preview.updatePreview(this.text);
        this.saveButton.enableSave();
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

const preview = new Preview();
const saveButton = new SaveButton();
const editor = new TextEditor(preview, saveButton);

editor.updateText('Skill Builder done');

// Task 1: Refactor the code to use a mediator pattern