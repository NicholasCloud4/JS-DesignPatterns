class ConsoleLogger {
	log(message) {
		console.log(message);
	}
}

class AlertPopupLogger {
	log(message) {
		alert(message);
	}
}

class NetworkLogger {
	constructor(networkConfiguration) {
		this.severityLevel = networkConfiguration;
	}
	log(message) {
		// Code to send message over the network
		console.log(`Sending over network: ${message}`);
	}
}

// Client code
const loggerType = 'console';
const networkConfiguration = {'url':"abc.com"};
let logger;

if (loggerType === 'console') {
	logger = new ConsoleLogger();
} else if (loggerType === 'alert') {
	logger = new AlertPopupLogger();
} else if (loggerType === 'network') {
	logger = new NetworkLogger(networkConfiguration);
}

logger.log('This is a log message');