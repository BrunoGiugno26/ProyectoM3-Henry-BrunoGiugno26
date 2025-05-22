import { AppointmentRegisterDTO } from "../dtos/AppointmentsDTO";
import { Appointment } from "../entities/Appointment.Entity";
import { Status } from "../interfaces/AppointmentInterface";
import { AppointmentRepository } from "../repositories/Appointment.repository";
import { CustomError } from "../utils/customError";
import { getUserByIdService } from "./userService";

export const getAppointmentService = async():Promise<Appointment[]>=> {
    const appointments:Appointment[] = await AppointmentRepository.find()
    if(appointments.length === 0 ) throw new CustomError(404,`No hay citas registradas`)
    return appointments 
}

export const getAppointmenTByIdService = async(id:number):Promise<Appointment>=>{
    
    const appointmentFound =  await AppointmentRepository.findOne({
        where:{
            id
        }
    })
    if (!appointmentFound) throw Error(`la cita con id : ${id} no fue encontrada`)
    return appointmentFound
}
export const registerAppointmentService = async(appointment:AppointmentRegisterDTO):Promise<Appointment> => {
    await getUserByIdService(appointment.userId)
    AppointmentRepository.validateAllowAppointments(appointment.date, appointment.time)
    await AppointmentRepository.validateExistingAppointments(appointment.userId, appointment.date, appointment.time)

    const newAppointment = AppointmentRepository.create({
        date:appointment.date,
        time:appointment.time,
        user:{
            id:appointment.userId
        }
    })
    return await AppointmentRepository.save(newAppointment)
}
export const cancelAppointmentService = async(id: number): Promise<void> =>{
    const appointmentFound = await AppointmentRepository.findOne({
        where:{
            id
        }
    })
    if(!appointmentFound) throw new CustomError(400,`La cita con id ${id} no existe `)
    appointmentFound.status = Status.cancelled
    await AppointmentRepository.save(appointmentFound)
}