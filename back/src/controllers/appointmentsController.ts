import { Request, Response } from 'express';
import { AppointmentRegisterDTO } from '../dtos/AppointmentsDTO';
import {
    getAppointmentsService,
    getAppointmentByIdService,
    registerAppointmentService,
    cancelAppointmentService,
} from '../services/appointmentService';

export const getAppointmentsController = async (req: Request, res: Response): Promise<void> => {
try {
    const appointments = await getAppointmentsService();
    res.status(200).json({
        msg: 'Obtener el listado de todas las citas',
        data: appointments,
    });
} catch (error) {
    res.status(500).json({
        msg: 'Ocurrió un error al obtener las citas',
        error: error instanceof Error ? error.message : 'Error desconocido',
    });
}
};

export const getAppointmentByIdController = async (
req: Request<{ id: string }>,
res: Response,
): Promise<void> => {
try {
    const id = parseInt(req.params.id);
    const appointment = await getAppointmentByIdService(id);
    res.status(200).json({
        msg: 'Obtener el detalle de una cita específica',
        data: appointment,
    });
} catch (error) {
    res.status(500).json({
        msg: 'Ocurrió un error al obtener la cita',
        error: error instanceof Error ? error.message : 'Error desconocido',
    });
}
};

export const registerAppointmentsController = async (
req: Request<unknown, unknown, AppointmentRegisterDTO>,
res: Response,
): Promise<void> => {try {
    const newAppointment = await registerAppointmentService(req.body);
    res.status(201).json({
        msg: 'Cita registrada exitosamente',
        data: newAppointment,
    });
} catch (error) {
    res.status(500).json({
        msg: 'Ocurrió un error al registrar la cita',
        error: error instanceof Error ? error.message : 'Error desconocido',
    });
}
};

export const cancelAppointmentController = async (
req: Request<{ id: string }>,
res: Response,
): Promise<void> => {
try {
    const id = parseInt(req.params.id);
    const cancelledAppointment = await cancelAppointmentService(id);
    res.status(200).json({
        msg: 'Cita cancelada exitosamente',
        data: cancelledAppointment,
    });
} catch (error) {
    res.status(500).json({
        msg: 'Ocurrió un error al cancelar la cita',
        error: error instanceof Error ? error.message : 'Error desconocido',
    });
}
};