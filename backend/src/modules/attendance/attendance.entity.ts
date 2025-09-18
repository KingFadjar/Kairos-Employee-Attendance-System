
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';

export type AttendanceStatus = 'IN' | 'OUT';

@Entity('attendance')
export class Attendance {
  @PrimaryGeneratedColumn('uuid') id: string;

  @ManyToOne(() => User, { eager: true }) user: User;

  @Column() date: string; // YYYY-MM-DD
  @Column() time: string; // HH:mm:ss
  @Column({ type: 'varchar' }) status: AttendanceStatus;

  @CreateDateColumn() createdAt: Date;
}
