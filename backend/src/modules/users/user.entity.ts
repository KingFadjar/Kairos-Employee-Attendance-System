
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

export type UserRole = 'EMPLOYEE' | 'ADMIN';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid') id: string;

  @Column({ unique: true }) email: string;

  @Column() name: string;

  @Column() position: string;

  @Column({ nullable: true }) phone: string;

  @Column({ nullable: true }) photoUrl: string;

  @Column({ default: 'EMPLOYEE' }) role: UserRole;

  @Column() passwordHash: string;

  @CreateDateColumn() createdAt: Date;
  @UpdateDateColumn() updatedAt: Date;
}
