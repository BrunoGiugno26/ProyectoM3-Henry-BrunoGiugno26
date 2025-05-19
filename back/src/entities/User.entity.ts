import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn, JoinColumn } from "typeorm";
import { Credential } from "./Credential.Entity"; // Asegúrate de la ruta correcta

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 100, nullable: false })
    name: string;

    @Column({ type: "varchar", length: 100, nullable: false, unique: true })
    email: string;

    @Column({ type: "date", nullable: false })
    birthDate: Date;

    @Column({ type: "integer", nullable: false, unique: true })
    dni: number;

    @OneToOne(() => Credential, (credential) => credential.user, { cascade: true })
    @JoinColumn({ name: "credentialsId" })
    credential: Credential;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}