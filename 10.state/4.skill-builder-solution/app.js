
class SupportTicket {
    constructor() {
        this.updateStatus(new OpenState());
    }

    updateStatus(state) {
        this.state = state;
    }

    displayStatus() {
        this.state.displayStatus();
    }
}


class OpenState {
    displayStatus() {
        console.log('Current status: open');
    }
}

class InProgressState {
    displayStatus() {
        console.log('Current status: in-progress');
    }
}

class ClosedState {
    displayStatus() {
        console.log('Current status: closed');
    }
}

const ticket = new SupportTicket();
ticket.updateStatus(new InProgressState());
ticket.displayStatus();