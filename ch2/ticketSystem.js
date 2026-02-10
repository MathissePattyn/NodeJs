const eventEmitter = require('events');

class TicketSystem extends eventEmitter {
    newTicket(customer, issue) {
        this.emit('ticketCreated', { customer, issue });
    }
}

module.exports = TicketSystem;