// Example 1


class Authenticator {
    constructor(decorator) {
        this.decorator = decorator;
    }

    authenticate(credentials) {
        this.decorator.authenticate(credentials);
    }
}

class OAuthDecorator {
    authenticate(credentials) {
        console.log('Authenticating using OAuth');
        // OAuth-specific logic
        console.log(`OAuth Token: ${credentials.token}`);
    }
}

class JWTDecorator {
    authenticate(credentials) {
        console.log('Authenticating using JWT');
        // JWT-specific logic
        console.log(`JWT Token: ${credentials.jwt}`);
    }
}


const oauthAuthenticator = new Authenticator(new OAuthDecorator());
oauthAuthenticator.authenticate({ token: 'abc123' });

const jwtAuthenticator = new Authenticator(new JWTDecorator());
jwtAuthenticator.authenticate({ jwt: 'xyz789' });

// example 2

class Exporter {
    constructor(decorator) {
        this.decorator = decorator;
    }

    export(data) {
        this.decorator.export(data);
    }
}

class CSVExport {
    export(data) {
        console.log('Exporting data as CSV');

        const csv = Object.keys(data).join(',') + '\n' + Object.values(data).join(',');
        console.log(csv);
    }
}

class JSONExport {
    export(data) {
        console.log('Exporting data as JSON');

        console.log(JSON.stringify(data, null, 2));
    }
}


const csvExporter = new Exporter(new CSVExport());
csvExporter.export({ name: 'John', age: 30 });

const jsonExporter = new Exporter(new JSONExport());
jsonExporter.export({ name: 'Jane', age: 25 });
