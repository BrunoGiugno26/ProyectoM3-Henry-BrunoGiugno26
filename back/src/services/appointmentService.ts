import { IAppointment, Status } from '../interfaces/AppointmentInterface';
import { AppointmentRegisterDTO } from '../dtos/AppointmentsDTO'; // Asegúrate de tener este DTO
import { getUserByIdService } from './userService'; // Importamos el servicio de usuarios

const appointments: IAppointment[] = [];
let identificador: number = 1;

export const getAppointmentsService = async (): Promise<IAppointment[]> => {
    return appointments;
};

export const getAppointmentByIdService = async (id: number): Promise<IAppointment | undefined> => {
    const appointmentFound: IAppointment | undefined = appointments.find(appointment => appointment.id === id);
    if (!appointmentFound) throw new Error(`El turno con id ${id} no fue encontrado`);
    return appointmentFound;
};

export const registerAppointmentService = async (appointmentRegisterDTO: AppointmentRegisterDTO): Promise<IAppointment> => {
  // 1. Verificar si el usuario existe
    await getUserByIdService(appointmentRegisterDTO.user_id);

  // 2. Verificar si ya existe un turno para el mismo usuario, fecha y hora
    const appointmentFound = appointments.find(
    (app) =>
        app.userId === appointmentRegisterDTO.user_id &&
        app.date.getTime() === new Date(appointmentRegisterDTO.date).getTime() &&
        app.time === appointmentRegisterDTO.time
);

if (appointmentFound) {
    throw new Error('Ya existe un turno para el usuario en la fecha y hora especificadas.');
}

  // 3. Crear el nuevo turno
const newAppointment: IAppointment = {
    id: identificador,
    date: new Date(appointmentRegisterDTO.date),
    time: appointmentRegisterDTO.time,
    userId: appointmentRegisterDTO.user_id,
    status: Status.active,
};

appointments.push(newAppointment);
    identificador++;
    return newAppointment;
};

export const cancelAppointmentService = async (id: number): Promise<IAppointment | undefined> => {
    const appointmentFoundIndex = appointments.findIndex(appointment => appointment.id === id);
    if (appointmentFoundIndex === -1) throw new Error(`El turno con id ${id} no fue encontrado`);

    appointments[appointmentFoundIndex].status = Status.cancelled;
    return appointments[appointmentFoundIndex];
};