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



function UIComponentFactory(type, props) {
    let component;

    if (type === "button") {
        component = new Button(props);
    } else if (type === "dropdown") {
        component = new Dropdown(props);
    } else if (type === "checkbox") {
        component = new Checkbox(props);
    }

    return component;
}



// usage
// const componentType = 'button';
// const componentType = 'dropdown';
 const componentType = 'checkbox';


const componentArea = document.getElementById('componentArea');

const componentProps = {
    button: { label: 'Submit' },
    dropdown: { label: 'Select', options: ['A', 'B', 'C'] },
    checkbox: { label: 'I agree' }
};

const component = UIComponentFactory(componentType, componentProps[componentType]);

componentArea.appendChild(component.render());
