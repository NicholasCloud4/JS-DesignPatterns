class Button {
    constructor(props) {
        this.label = props.label;
    }

    render() {
        const button = document.createElement('button');
        button.textContent = this.label;
        return button;
    }
}

class Dropdown {
    constructor(props) {
        this.label = props.label;
        this.options = props.options || [];
    }

    render() {
        const dropdown = document.createElement('select');
        this.options.forEach(option => {
            const optionElement = document.createElement('option');
            optionElement.textContent = option;
            dropdown.appendChild(optionElement);
        });
        return dropdown;
    }
}

class Checkbox {
    constructor(props) {
        this.label = props.label;
    }

    render() {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        label.textContent = this.label;
        label.prepend(checkbox);
        return label;
    }
}





// usage
// const componentType = 'button';
 const componentType = 'dropdown';
// const componentType = 'checkbox';


const componentArea = document.getElementById('componentArea');

if (componentType === 'button') {
    const button = new Button({ label: 'Submit' });
    componentArea.appendChild(button.render());
} else if (componentType === 'dropdown') {
    const dropdown = new Dropdown({ label: 'Select', options: ['A', 'B', 'C'] });
    componentArea.appendChild(dropdown.render());
} else if (componentType === 'checkbox') {
    const checkbox = new Checkbox({ label: 'I agree' });
    componentArea.appendChild(checkbox.render());
} else {
    throw new Error('Invalid component type');
}

// Task: Refactor the code to use a factory function to create the components. The factory function
// should take the component type as an argument and return the corresponding component instance.