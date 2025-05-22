import { AppDataSource } from "../config/dataSource";
import { Appointment } from "../entities/Appointment.Entity";
import { CustomError } from "../utils/customError";

export const AppointmentRepository =  AppDataSource.getRepository(Appointment).extend({

    validateAllowAppointments: function(date:Date, time: string):void{
        const [hours,minutes] = time.split(':').map(Number);
        const AppointmentDate = new Date(date);
        AppointmentDate.setHours(hours, minutes, 0)
        const today = new Date()
        
        const appointmentDateArg = new Date(AppointmentDate.getTime() - 3 * 60 * 60 * 1000)
        const nowArg = new Date (new Date().getTime()- 3 * 60 * 60 * 1000)

        if(appointmentDateArg < nowArg ){
            throw new CustomError(400,`No se pueden agendar citas para fechas pasadas`)
        }
        const diffmillisec = today.getTime() - AppointmentDate.getTime()
        const diffHours =  diffmillisec / (1000 * 60 * 60)

        if (diffHours > 24 ) throw new CustomError(400, `Las citas deben agendarse con al menos 24 ghoras de anticipacion`)

        const finde = appointmentDateArg.getUTCDay()
        if(finde === 5 || finde === 6){
            throw new CustomError(400,`No se pueden agendar cita los fines de semanas`)
        }
        if (hours<8 || hours>17){
            throw new CustomError(400,`Las citas deben agendarse entre las 8 am y las 6 pm`)
        }
    },
    validateExistingAppointments: async  function(userId:number, date:Date, time:string): Promise <void> { 
        const appointmentFound= await this.findOne({
            where:{
                user:{
                    id: userId
                },
                time:time,
                date:date
            }
        })
        if (appointmentFound) throw new CustomError(400, (`La cita con fecha: ${date} y hora ${time} ya existe la cita para el usuario con id: ${userId}`))
    }
})