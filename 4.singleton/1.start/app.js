class Config {
    constructor() {
        this.settings = {
            theme: "light",
            language: "en"
        };
    }
    getSetting(name) {
        return this.settings[name];
    }
    setSetting(name, value) {
        this.settings[name] = value;
    }

}

// component 1
const config1 = new Config();
console.log('component 1', config1.getSetting("theme")); // Output: light



// component 2
const config2 = new Config();
config2.setSetting("theme", "dark");
console.log('component 2 changes theme to dark');
console.log('component 2', config2.getSetting("theme")); // Output: dark



// back in component 1
console.log('component 1', config1.getSetting("theme")); // Output: light (this is wrong)


// Confirming singleton behavior
console.log(config1 === config2); // Output: false