
# Kairos – WFH Attendance & HR Monitoring (NestJS + React + PostgreSQL)

## Stack
- Backend: NestJS 10, TypeORM, JWT, Socket.io
- Frontend: React + Vite + Tailwind
- DB: PostgreSQL (host=localhost, port=5432, db=Kairos, user=postgres, pass=753159)

## Quick Start
1) Prepare PostgreSQL with database **Kairos**.
2) Backend:
```bash
cd backend
cp .env.example .env
npm i
npm run build && node dist/main.js  # or: npm run start:dev
# Seed admin
npm run seed
```
API base: `http://localhost:3001`

3) Frontend:
```bash
cd ../frontend
npm i
npm run dev
```
Open `http://localhost:5173`

### Login
- Admin: `admin@company.com` / `admin123`
- Create employees in **Admin → Employees**

## API Highlights
- `POST /auth/login` { email, password }
- `GET /users/me` + `PATCH /users/me`
- `GET /users` (admin), `POST /users`, `PATCH /users/:id`
- `POST /attendance/mark` { status: 'IN'|'OUT' }
- `GET /attendance/summary?from=YYYY-MM-DD&to=YYYY-MM-DD`
- `GET /attendance/all` (admin RO)

## Realtime Notification
Admin page subscribes to WebSocket (`profile.updated`) and shows alert when any employee updates profile.

=========================================================================================================
## 📝 Demo

# 🚀 Kairos Employee Attendance System

Fullstack skill test project: **Aplikasi Absensi WFH Karyawan**  
Built with:
- **Backend**: [NestJS](https://nestjs.com/) + TypeORM + PostgreSQL  
- **Frontend**: [React.js](https://react.dev/) + Tailwind CSS + Vite  
- **Database**: PostgreSQL  
- **Realtime Alerts**: WebSocket (Socket.IO)

---

## 📦 Features

### 👨‍💼 Employee
- Login dengan email & password perusahaan.
- **Profile**  
  - Lihat nama, email, posisi, nomor telepon, foto.  
  - Update foto, nomor telepon, dan password.  
  - Saat update profil → otomatis kirim event **profile.updated** ke Admin via WebSocket.  
- **Attendance**  
  - Check-in (masuk) sekali per hari.  
  - Check-out (pulang) sekali per hari.  
  - Summary absen dengan filter date range.  
  - Status `IN` ditampilkan hijau, `OUT` merah.

### 🛠 Admin HRD
- **Employees**: Kelola data karyawan (tambah/update).  
- **Attendance (RO)**: Lihat absensi semua karyawan, bisa filter date range.  
- **Realtime Alerts**: Menerima notifikasi realtime jika ada karyawan yang update profil.

---

## ⚡ Tech Requirements Fulfilled

### Backend
- ✅ Proper DB structure (PostgreSQL + TypeORM entities).
- ✅ API microservices dengan NestJS.
- ✅ CRUD: Users & Attendance.
- ✅ WebSocket Gateway untuk realtime event.

### Frontend
- ✅ Responsive UI (Laptop & Mobile).
- ✅ CSS Framework: Tailwind.
- ✅ API integration ke backend.
- ✅ Custom components (Profile, Attendance, Alerts, dsb).

---

## 🗄 Database Schema

### users
| Field         | Type        |
|---------------|-------------|
| id (PK)       | uuid        |
| name          | varchar     |
| email         | varchar     |
| phone         | varchar     |
| photoUrl      | varchar     |
| position      | varchar     |
| passwordHash  | varchar     |

### attendance
| Field         | Type        |
|---------------|-------------|
| id (PK)       | uuid        |
| userId (FK)   | uuid        |
| date          | date        |
| time          | time        |
| status        | enum(IN,OUT)|

---

## 🔌 API Endpoints

### Auth
- `POST /auth/login` → login employee/admin.

### Users
- `GET /users/me` → get current user profile.
- `PATCH /users/me` → update current user profile (trigger realtime alert).
- `GET /users` → list all users (admin).
- `POST /users` → create new user (admin).
- `PATCH /users/:id` → update user (admin).

### Attendance
- `POST /attendance/mark` → mark attendance (`IN` / `OUT`).
- `GET /attendance/summary?from=YYYY-MM-DD&to=YYYY-MM-DD` → employee summary.
- `GET /attendance/all?from=YYYY-MM-DD&to=YYYY-MM-DD` → admin attendance overview.

### WebSocket
- Event: `profile.updated` → emitted setiap kali employee update profil.

---

## ▶️ How to Run

### 1. Backend (NestJS)
```bash
cd backend
npm install
npm run start:dev
