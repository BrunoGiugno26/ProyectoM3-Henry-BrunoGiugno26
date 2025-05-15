import { Router } from 'express';
import usersRouter from './usersRouter';
import appointmentsRouter from './appointmentsRouter';

const router = Router();

// Montar el enrutador de usuarios en la ruta /users
router.use('/users', usersRouter);

// Montar el enrutador de citas en la ruta /appointments
router.use('/appointments', appointmentsRouter);

export default router;