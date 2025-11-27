// src/routes/appointments.js
import express from 'express';
import * as appointmentController from '../controllers/appointmentController.js';

const router = express.Router();

// GET /api/appointments - Listar todas las citas
router.get('/', appointmentController.getAllAppointments);

// POST /api/appointments - Crear nueva cita
router.post('/', appointmentController.createAppointment);

// GET /api/appointments/:id - Obtener una cita por ID
router.get('/:id', appointmentController.getAppointment);

// PUT /api/appointments/:id - Actualizar una cita por ID
router.put('/:id', appointmentController.updateAppointment);

// DELETE /api/appointments/:id - Eliminar una cita por ID
router.delete('/:id', appointmentController.deleteAppointment);

export default router;
