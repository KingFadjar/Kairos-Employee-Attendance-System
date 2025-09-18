
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../modules/users/user.entity';
import * as bcrypt from 'bcryptjs';

const ds = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432', 10),
  username: process.env.DATABASE_USER || 'postgres',
  password: process.env.DATABASE_PASS || '753159',
  database: process.env.DATABASE_NAME || 'Kairos',
  entities: [User],
  synchronize: true,
});

async function run() {
  await ds.initialize();
  const repo = ds.getRepository(User);
  const exists = await repo.findOne({ where: { email: 'admin@company.com' } });
  if (!exists) {
    const admin = repo.create({
      email: 'admin@company.com',
      name: 'Admin HRD',
      position: 'HRD',
      role: 'ADMIN',
      passwordHash: await bcrypt.hash('admin123', 10),
      phone: '0800000000',
      photoUrl: ''
    });
    await repo.save(admin);
    console.log('Seeded admin: admin@company.com / admin123');
  }
  await ds.destroy();
}
run().catch(console.error);
