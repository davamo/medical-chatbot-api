let appointments = [];
let appointmentId = 1;

export const getAllAppointments = (req, res) => {
  res.json({ success: true, appointments });
};

export const createAppointment = (req, res) => {
  const { date, time, reason } = req.body;
  
  if (!date || !time || !reason) {
    return res.status(400).json({ error: 'Faltan campos' });
  }

  const appointment = {
    id: appointmentId++,
    date,
    time,
    reason,
    createdAt: new Date()
  };

  appointments.push(appointment);
  res.status(201).json({ success: true, appointment });
};

export const getAppointment = (req, res) => {
  const apt = appointments.find(a => a.id === parseInt(req.params.id));
  if (!apt) return res.status(404).json({ error: 'No encontrada' });
  res.json({ success: true, appointment: apt });
};

export const updateAppointment = (req, res) => {
  const apt = appointments.find(a => a.id === parseInt(req.params.id));
  if (!apt) return res.status(404).json({ error: 'No encontrada' });
  
  Object.assign(apt, req.body);
  res.json({ success: true, appointment: apt });
};

export const deleteAppointment = (req, res) => {
  const index = appointments.findIndex(a => a.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'No encontrada' });
  
  const deleted = appointments.splice(index, 1);
  res.json({ success: true, appointment: deleted[0] });
};
