class Appointment {
  constructor(id, date, time, reason) {
    this.id = id;
    this.date = date;
    this.time = time;
    this.reason = reason;
    this.createdAt = new Date();
  }
}

export default Appointment;
