const EventEmitter = require('events');
const emitter = new EventEmitter();

class TicketSystem extends EventEmitter {
    createTicket(customer, issue) {
        this.emit('ticketCreated', {customer: customer, issue: issue});
    }
}

module.exports = TicketSystem;