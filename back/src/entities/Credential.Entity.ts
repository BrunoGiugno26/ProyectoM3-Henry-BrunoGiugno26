import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn, OneToOne } from "typeorm"; // ¡Añadir 'OneToOne' aquí!
import { User } from "./User.entity"; // ¡Importar 'User' aquí!

@Entity("credentials")
export class Credential{

    @PrimaryGeneratedColumn()
    id: number

    @Column({ type: "varchar", length:100, unique:true, nullable:false})
    username:string

    @Column({ type: "varchar", length:255, nullable:false})
    password: string

    // ¡¡¡CAMBIO AQUÍ!!! Se añade el decorador para la relación inversa
    @OneToOne(() => User, (user) => user.credentials) // Esto indica que esta relación es el inverso de 'credentials' en la entidad User
    user: User // Esta propiedad será el User asociado a estas Credenciales

    @CreateDateColumn()
    createAt?: Date

    @UpdateDateColumn()
    updateAt?: Date
}