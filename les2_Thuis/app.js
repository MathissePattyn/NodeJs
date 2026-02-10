
// var logger = require('./logger');
// console.log(logger);

// const log = require('./logger');
// log('message');

// const logger = require('./logger');
// logger.log('Info');
// logger.error('Error!');

// const Logger = require('./logger');
// const logger = new Logger();
// logger.log('Message');

// const Calculator = require('./calculator');
// const calculator = new Calculator();
// console.log(calculator.add(2, 3));
// console.log(calculator.subtract(5, 2));
// console.log(calculator.multiply(4, 6));
// console.log(calculator.divide(10, 2));

// const EventEmitter = require('events');
// const emitter = new EventEmitter();

// emitter.on('messageLogged', function(arg) {
//     console.log('Listener called', arg);
// });

// const log = require('./logger');
// log('message');

// const Logger = require('./logger');
// const logger = new Logger();

// logger.on('messageLogged', function(arg) {
//     console.log('Listener called', arg);
// });

// logger.log('message');


const TicketSystem = require('./TicketSystem');
const ticketSystem = new TicketSystem();
ticketSystem.on('ticketCreated', function(arg) {
    console.log('Ticket created:', arg);
});

ticketSystem.createTicket('John Doe', 'Cannot log in to my account');
