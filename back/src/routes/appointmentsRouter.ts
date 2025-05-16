import { Request, Response, Router } from 'express';
import { AppointmentRegisterDTO } from '../dtos/AppointmentsDTO';
import {
    cancelAppointmentController,
    getAppointmentByIdController,
    getAppointmentsController,
    registerAppointmentsController,
} from '../controllers/appointmentsController';

const appointmentsRouter = Router();

appointmentsRouter.get('/', (req: Request, res: Response) => getAppointmentsController(req, res));
appointmentsRouter.get('/:id', (req: Request<{ id: string }>, res: Response) =>
    getAppointmentByIdController(req, res),
);
appointmentsRouter.post(
    '/schedule',
    (req: Request<unknown, unknown, AppointmentRegisterDTO>, res: Response) => registerAppointmentsController(req, res),
);

appointmentsRouter.put('/cancel/:id', (req: Request<{ id: string }>, res: Response) =>
    cancelAppointmentController(req, res),
);

export default appointmentsRouter;