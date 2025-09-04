// Example 1: Validation
console.log('Example 1: Validation');

class FormInput {
    constructor() {
        this.value = '';
    }

    updateValue(val) {
        this.value = val;
        validator.validate(this.value);
        submitButton.toggle(val.length > 3);
    }
}

class Validator {
    validate(value) {
        console.log(value.length > 3 ? 'Valid' : 'Too short');
    }
}

class SubmitButton {
    toggle(enabled) {
        console.log(enabled ? 'Submit enabled' : 'Submit disabled');
    }
}

const validator = new Validator();
const submitButton = new SubmitButton();
const input = new FormInput();

input.updateValue('Yo');

// Example 2: Image Uploader

console.log('Example 2: Image Uploader');
class Uploader {
    upload(file) {
        progressBar.show();
        gallery.refresh(file.name);
    }
}

class ProgressBar {
    show() {
        console.log('Uploading...');
    }
}

class Gallery {
    refresh(fileName) {
        console.log(`Added ${fileName} to gallery`);
    }
}

const progressBar = new ProgressBar();
const gallery = new Gallery();
const uploader = new Uploader();

uploader.upload({ name: 'photo.jpg' });
