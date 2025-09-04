class InfoSign {
    constructor(inputObject, message) {
        this.inputObject = inputObject;
        this.message = message;
    }

    render() {
        return `<div class="info"> Info: ${this.message}</div>` + this.inputObject.render();
    }
}
class WarningSign {
    constructor(inputObject, message) {
        this.inputObject = inputObject;
        this.message = message;
    }

    render() {
        return `<div> Warning: ${this.message}</div>` + this.inputObject.render();
    }
}

class InputField {
    render(infoText, warningText) {
        let output = '';
        return output + `<input type="text">`;
    }
}

class TextAreaField {
    render() {
        let output = '';
        return output + `<textarea />`;
    }
}

/*


class InputFieldWithInfo extends InputField {
    constructor(infoText) {
        super();
        this.infoText = infoText;
    }

    render() {
        return `<div> Info: ${this.infoText}</div>` + super.render();
    }
}



class InputFieldWithWarning extends InputField {
    constructor(warningText) {
        super();
        this.warningText = warningText;
    }

    render() {
        return `<div> Warning: ${this.warningText}</div>` + super.render();
    }
}




class InputFieldWithWarningANDInfo extends InputField {
    constructor(warningText) {
        super();
        this.warningText = warningText;
    }

    render() {
        return `<div> Info: ${this.infoText}</div>` + `<div> Warning: ${this.warningText}</div>` + super.render();
    }
}

*/



let inputField = new InputField();
let infoInput = new InfoSign(inputField, 'email');
// console.log(infoInput.render());

let inputField2 = new InputField();
let warningInput = new WarningSign(inputField2, 'Wrong email');
// console.log(warningInput.render());



let textAreaField  = new TextAreaField();
let warningInput2 = new WarningSign(textAreaField, 'Text too long');
let warningAndInfoInput = new InfoSign(warningInput2, 'Important Information');
console.log(warningAndInfoInput.render());






// console.log(new InputField().render('optional'));
//
// console.log(new InputField().render('optional', 'Wrong format'));
//
// console.log(new TextAreaField().render());

// 1. add support for warning div
// 3. Add info and warning for the text area