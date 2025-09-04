class InputField {
    render(infoText) {
        let output = '';
        if (infoText){
            output += `<div> Info: ${infoText}</div> `;
        }
        return output + `<input type="text">`;
    }
}

class TextAreaField {
    render() {
        let output = '';
        return output + `<textarea />`;
    }
}


console.log(new InputField().render('optional'));

console.log(new TextAreaField().render());

// 1. add support for warning div
// 3. Add info and warning for the text area