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



class BufferedLogger {
  constructor(bufferSize = 10) {
    this.bufferSize = bufferSize;
    this.buffer = [];
  }

  log(message) {
    this.buffer.push(message);
    if (this.buffer.length >= this.bufferSize) {
      this.flush();
    }
  }

  flush() {
    console.log('Flushing logs:', this.buffer.join('\n'));
    this.buffer = [];
  }
}


// Client code

class LoggerFactory {
  createLogger(loggerType) {
    let logger;
    if (loggerType === 'console') {
      logger = new ConsoleLogger();
    } else if (loggerType === 'alert') {
      logger = new AlertPopupLogger();
    } else if (loggerType === 'buffered') {
      const bufferSize = 3;
      logger = new BufferedLogger(bufferSize);
    } else if (loggerType === 'network') {
      const networkConfiguration = {'url':"abc.com"};
      logger = new NetworkLogger(networkConfiguration);
    }
    return logger;
  }
}





// const loggerType = 'console';
// const loggerType = 'alert';
// const loggerType = 'network';
const loggerType = 'buffered';



const logger = new LoggerFactory().createLogger(loggerType);

logger.log('This is a log message');
logger.log('This is a log message1');
logger.log('This is a log message2');


//
// const logger = new LoggerFactory().createLogger(loggerType);
//
//
// const logger = new LoggerFactory().createLogger(loggerType);
