// var url = "http://mylogger.io/log";

// function log(message) {
//     // Send an HTTP request
//     console.log(message);
// }

// module.exports.log = log;

// class Logger {
//     log(message) {
//         console.log(message)
//     }
//     error(message) {
//         console.error(message)
//     }
// }

// const eventEmitter = require('events');
// const emitter = new eventEmitter();

// function log(message) {
//     console.log(message);
//     emitter.emit('messageLogged', { id: 1, url: 'http://mylogger.io/log' });
// }

// module.exports = log;

const eventEmitter = require('events');

class Logger extends eventEmitter{
    log(message) {
        console.log(message);
        this.emit('messageLogged', { id: 1, url: 'http://mylogger.io/log' });
    }  
}

module.exports = Logger;