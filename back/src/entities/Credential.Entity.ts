import { Column, CreateDateColumn, Entity, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn} from "typeorm";
import { User } from "./User.entity"; // Asegúrate de la ruta correcta

@Entity("credentials")
export class Credential {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: "varchar", length: 100, unique: true, nullable: false })
    username: string;

    @Column({ type: "varchar", length: 255, nullable: false })
    password: string;

    @OneToOne(() => User, (user) => user.credential)
    user: User;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;
}