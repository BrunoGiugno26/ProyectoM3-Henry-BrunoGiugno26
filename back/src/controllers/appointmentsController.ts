import { Request, Response } from "express"
import { AppointmentRegisterDTO } from "../dtos/AppointmentsDTO"
import { cancelAppointmentService, getAppointmenTByIdService, getAppointmentService, registerAppointmentService } from "../services/appointmentService"
import { Appointment } from "../entities/Appointment.Entity"

export const getAppointmentsController = async (req: Request,res: Response):Promise<void> =>{
    try{
        const appointments: Appointment[] = await getAppointmentService()
        res.status(200).json({
        msg:"Obtener el listado de todos los turnos de todos los usuarios",
        data: appointments
    })  
    } catch (error){
        res.status(404).json({
        msg: "Ocurrio un error",
        error:error instanceof Error ? error.message : "Error desconocido"
        })
    }
}
export const getAppointmentByIdController = async (req: Request<{id: string}>   ,res: Response):Promise<void> =>{
    try{
        const appointmentFound:Appointment =await getAppointmenTByIdService(parseInt(req.params.id))
        res.status(200).json({
        msg:"Obtener el detalle de un turno específico",
        data: appointmentFound
    })  
    } catch (error){
        res.status(404).json({
        msg: "Ocurrio un error",
        error:error instanceof Error ? error.message : "Error desconocido"
        })
    }
}
export const registerAppointmentsController = async (req: Request<unknown,unknown,AppointmentRegisterDTO>   ,res: Response):Promise<void> =>{
    try{
        const appointmentCreate:Appointment = await registerAppointmentService(req.body)
        res.status(201).json({
        msg:"Agendar un nuevo turno",
        data: appointmentCreate
    })  
    } catch (error){
        res.status(400).json({
        msg: "Ocurrio un error",
        error:error instanceof Error ? error.message : "Error desconocido"
        })
    }
}
export const cancelStatusAppointmentsController = async (req: Request<{id: string}>,res: Response):Promise<void> =>{
    try{
        await cancelAppointmentService(parseInt(req.params.id))
        res.status(200).json({
        msg:"Cita cancelada con exito"
    })  
    } catch (error){
        res.status(404).json({
        msg: "Ocurrio un error",
        error:error instanceof Error ? error.message : "Error desconocido"
        })
    }
}