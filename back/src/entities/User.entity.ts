// back/src/entities/User.entity.ts

import { Column, CreateDateColumn, Entity, JoinColumn, OneToMany, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm"
import { Credential } from "./Credential.Entity"
import { Appointment } from "./Appointment.Entity"

@Entity("users")
export class User{

    @PrimaryGeneratedColumn()
    id:number

    @Column({type:'varchar', length:100, nullable:false})
    name:string

    @Column({type:'varchar', length:100, nullable:false, unique:true})
    email:string

    // --- INICIO DE LA ÚNICA MODIFICACIÓN AQUÍ PARA EL MANEJO DE LA FECHA ---
    @Column({
        type: "date",
        nullable: false,
        transformer: {
            from: (value: string | Date | null) => {
                // Cuando se lee de la DB (viene como string 'YYYY-MM-DD' o Date)
                if (value === null) return null;
                if (value instanceof Date) return value; // Si ya es Date, lo devolvemos
                // Si es string, lo parseamos como UTC para evitar desplazamiento por huso horario
                const [year, month, day] = value.split('-').map(Number);
                return new Date(Date.UTC(year, month - 1, day)); // month - 1 porque Date.UTC usa 0 para Enero
            },
            to: (value: Date | null) => {
                // Cuando se escribe a la DB (viene como Date)
                if (value === null) return null;
                // Formateamos como YYYY-MM-DD (UTC para evitar desfase)
                return value.toISOString().split('T')[0];
            }
        }
    })
    birthdate:Date
    // --- FIN DE LA MODIFICACIÓN ---

    @Column({type:'integer', nullable:false, unique:true})
    nDni: number

    @OneToOne( () => Credential, {cascade: true} )
    @JoinColumn()
    credentials: Credential

    @OneToMany(()=> Appointment, (appointment) => appointment.user)
    appointments: Appointment[]

    @CreateDateColumn()
    createAt?: Date

    @UpdateDateColumn()
    updateAt?: Date

}