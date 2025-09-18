import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';
import { AlertsGateway } from '../../gateways/alerts.gateway';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private repo: Repository<User>,
    private alertsGateway: AlertsGateway,
  ) {}

  async findById(id: string) {
    const user = await this.repo.findOne({ where: { id } });
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findAll() {
    return this.repo.find();
  }

  async create(data: Partial<User> & { password: string }) {
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = this.repo.create({ ...data, passwordHash });
    return this.repo.save(user);
  }

  async update(id: string, data: Partial<User> & { password?: string }) {
    const user = await this.findById(id);
    if (data.password) {
      data.passwordHash = await bcrypt.hash(data.password, 10);
      delete data.password;
    }
    Object.assign(user, data);
    const updatedUser = await this.repo.save(user);

    this.alertsGateway.sendProfileUpdated(updatedUser.id);

    return updatedUser;
  }

  async updateProfile(userId: string, dto: Partial<User>) {
    const user = await this.findById(userId);
    Object.assign(user, dto);
    const updatedUser = await this.repo.save(user);

    this.alertsGateway.sendProfileUpdated(userId);

    return updatedUser;
  }
}
