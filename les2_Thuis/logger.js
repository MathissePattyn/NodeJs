// var url = 'http://mijnlogger.io/log';

// function log(message) {
//     // Send an HTTP request
//     console.log(message);
// }

// module.exports.log = log;

// function log(message) {console.log(message);}
// function error(message) {console.error(message);}

// module.exports = {
//     log: log,
//     error: error
// };

// class Logger {
//     log(message) {console.log(message);}
//     error(message) {console.error(message);}
// }

// module.exports = Logger;
// logger.js
// const EventEmitter = require('events');
// const emitter = new EventEmitter();  // Different instance!

// function log(message) {
//     console.log(message);
//     emitter.emit('messageLogged', {id: 1, url: 'http//...'});
// }

// module.exports = log;


const EventEmitter = require('events');
class Logger extends EventEmitter {
    log(message) {
        console.log(message);
        this.emit('messageLogged', {id: 1, url: 'http//...'});
    }
}

module.exports = Logger;