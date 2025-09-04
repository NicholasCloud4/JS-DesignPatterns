// Example 1
console.log('Example 1: Validation');
class FormInput {
    constructor(mediator) {
        this.mediator = mediator;
        this.value = '';
    }

    updateValue(val) {
        this.value = val;
        this.mediator.notify(this, 'inputChanged', val);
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

class FormMediator {
    constructor() {
        this.input = null;
        this.validator = null;
        this.submitButton = null;
    }

    notify(sender, event, value) {
        if (sender === this.input && event === 'inputChanged') {
            this.validator.validate(value);
            this.submitButton.toggle(value.length > 3);
        }
    }
}


const mediator = new FormMediator();
const validator = new Validator();
const submitButton = new SubmitButton();
const input = new FormInput(mediator);

mediator.input = input;
mediator.validator = validator;
mediator.submitButton = submitButton;

input.updateValue('Yo');


// Example 2: Image Uploader
console.log('Example 2: Image Uploader');


class Uploader {
    constructor(mediator) {
        this.mediator = mediator;
    }

    upload(file) {
        this.mediator.notify(this, 'fileUploaded', file);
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

class UploadMediator {
    constructor() {
        this.uploader = null;
        this.progressBar = null;
        this.gallery = null;
    }

    notify(sender, event, file) {
        if (sender === this.uploader && event === 'fileUploaded') {
            this.progressBar.show();
            this.gallery.refresh(file.name);
        }
    }
}

const uploadMediator = new UploadMediator();
const uploader = new Uploader(uploadMediator);
const progressBar = new ProgressBar();
const gallery = new Gallery();

uploadMediator.uploader = uploader;
uploadMediator.progressBar = progressBar;
uploadMediator.gallery = gallery;

uploader.upload({ name: 'photo.jpg' });
