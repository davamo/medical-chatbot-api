let appointments = [];

export const scheduleAppointment = async (args) => {
  const { date, time, reason } = args;
  const appointment = {
    id: Math.random().toString(36).substring(7),
    date, time, reason
  };
  appointments.push(appointment);
  return { success: true, appointment };
};

export const listAppointments = async () => {
  return { success: true, appointments };
};
