
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Attendance } from './attendance.entity';

function todayRange() {
  const d = new Date();
  const y = d.getFullYear(), m = String(d.getMonth()+1).padStart(2,'0'), day = String(d.getDate()).padStart(2,'0');
  const yyyyMM = `${y}-${m}`;
  return { from: `${yyyyMM}-01`, to: `${y}-${m}-${day}` };
}

@Injectable()
export class AttendanceService {
  constructor(@InjectRepository(Attendance) private repo: Repository<Attendance>) {}

  async mark(userId: string, status: 'IN'|'OUT') {
    const now = new Date();
    const date = now.toISOString().slice(0,10);
    const time = now.toTimeString().slice(0,8);
    const record = this.repo.create({ user: { id: userId } as any, date, time, status });
    return this.repo.save(record);
  }

  async summary(userId: string, from?: string, to?: string) {
    const range = { from, to };
    if (!from || !to) Object.assign(range, todayRange());
    const where: any = { date: Between(range.from, range.to) };
    if (userId) where.user = { id: userId };
    return this.repo.find({ where, order: { date: 'ASC', time: 'ASC' } });
  }

  async allSubmissions(from?: string, to?: string) {
    const range = { from, to };
    if (!from || !to) Object.assign(range, todayRange());
    return this.repo.find({ where: { date: Between(range.from, range.to) }, order: { date: 'DESC', time: 'DESC' } });
  }
}
