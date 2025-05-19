import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity("appointments")
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "date", nullable: false })
    date: Date;

    @Column({ type: "time", nullable: false })
    time: string;

    @Column({ type: "timestamp", nullable: false })
    fechaHoraTurno: Date;

  @Column({ type: "integer" }) // Podría ser la clave foránea a User, pero sin la relación definida
    userId: number;

    @CreateDateColumn()
    fechaCreacion: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}