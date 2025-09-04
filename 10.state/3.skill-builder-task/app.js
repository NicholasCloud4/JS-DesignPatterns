class SupportTicket {
  constructor() {
    this.status = 'open';
  }

  updateStatus(newStatus) {
    if (newStatus === 'in-progress') {
      this.status = 'in-progress';
    } else if (newStatus === 'closed') {
      this.status = 'closed';
    } else {
      this.status = 'open';
    }
  }

  displayStatus() {
    console.log("Current status: ... ");
  }
}

const ticket = new SupportTicket();
ticket.updateStatus('in-progress');
ticket.displayStatus();


// Task: replicate the same functionality using the State pattern.
// You do not need to transition ticket states, just set and display the current state manually.









