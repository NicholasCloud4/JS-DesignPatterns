// Example 1: User Authentication in CMS

function authenticateUser(authType, credentials) {
    if (authType === 'OAuth') {
        console.log('Authenticating using OAuth');
        // OAuth specific logic
        console.log(`OAuth Token: ${credentials.token}`);
    } else if (authType === 'JWT') {
        console.log('Authenticating using JWT');
        // JWT specific logic
        console.log(`JWT Token: ${credentials.jwt}`);
    } else {
        console.log('Unsupported authentication method');
    }
}

authenticateUser('OAuth', { token: 'abc123' });
authenticateUser('JWT', { jwt: 'xyz789' });

// -------------------------------------------




// Example 2: Data Export in CRM

function exportData(format, data) {
    if (format === 'CSV') {
        console.log('Exporting data as CSV');

        const csv = Object.keys(data).join(',') + '\n' + Object.values(data).join(',');
        console.log(csv);
    } else if (format === 'JSON') {
        console.log('Exporting data as JSON');

        console.log(JSON.stringify(data, null, 2));
    } else {
        console.log('Unsupported export format');
    }
}

exportData('CSV', { name: 'John', age: 30 });
exportData('JSON', { name: 'Jane', age: 25 });


