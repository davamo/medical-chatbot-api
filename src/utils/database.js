const database = {
  appointments: [],
  addAppointment(apt) {
    this.appointments.push(apt);
    return apt;
  }
};

export default database;
