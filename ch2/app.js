// var logger = require('./logger')

// console.log(logger)


// const logger = require('./logger')
// logger.log("message")

// const Logger = require('./logger');
// const logger = new Logger();
// logger.log("message");
// logger.error("error message");

// const Calculator = require('./calculator');
// const calculator = new Calculator();
// console.log(calculator.add(2, 3));  
// console.log(calculator.subtract(5, 2));
// console.log(calculator.multiply(4, 6));
// console.log(calculator.divide(10, 2));

// const path = require("path"); // No ./ for built-in modules!

// const pathObj = path.parse(__filename);
// console.log(pathObj);

// const fs = require('fs');
// fs.readdir('./', (err, files) => {
//     if (err) {
//         console.error('Error reading directory:', err);
//     } else {
//         console.log('Files in directory:', files);
//     }
// });

// const eventEmitter = require('events');
// const emitter = new eventEmitter();

// emitter.on('messageLogged', (arg) => {
//     console.log('Listener called', arg);
// });

// const log = require('./logger');

// log('message');

// const Logger = require('./logger');
// const logger = new Logger();
// logger.on('messageLogged', (arg) => {
//     console.log('Listener called', arg);
// });
// logger.log('message');

// const TicketSystem = require('./ticketSystem');
// const ticketSystem = new TicketSystem();
// ticketSystem.on('ticketCreated', (arg) => {
//     console.log('Ticket created:', arg);
// });
// ticketSystem.newTicket('John Doe', 'Issue with product');
// ticketSystem.newTicket('Jane Smith', 'Unable to login');
