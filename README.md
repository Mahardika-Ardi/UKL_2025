# 📘 Attendance Management API

API ini dibuat menggunakan **Express.js** dan **Prisma ORM** untuk mengelola data kehadiran (presensi) pengguna seperti siswa atau karyawan.  
Program ini menyediakan fitur untuk mencatat kehadiran, menampilkan riwayat, dan menampilkan analisis kehadiran berdasarkan rentang waktu tertentu.

---

## 🚀 Fitur Utama

- 👤 **Manajemen User**

  - Menambah user baru
  - Melihat data user (tanpa menampilkan password)
  - Mengubah data user

- 🕒 **Kehadiran**

  - Input presensi (`Hadir`, `Izin`, `Sakit`, `Alpha`)
  - Menampilkan riwayat presensi per user
  - Menampilkan rekap bulanan

- 📊 **Analisis**
  - Analisis kehadiran berdasarkan rentang waktu tertentu
  - Persentase kehadiran tiap status
  - Dapat dikelompokkan berdasarkan `role` (misal: “Siswa”)

---

## ⚙️ Teknologi yang Digunakan

| Teknologi              | Fungsi                         |
| ---------------------- | ------------------------------ |
| **Node.js**            | Runtime utama aplikasi         |
| **Express.js**         | Framework backend              |
| **Prisma ORM**         | Pengelolaan dan query database |
| **MySQL / PostgreSQL** | Database penyimpanan data      |
| **bcrypt**             | Hashing password               |
| **dotenv**             | Manajemen environment variable |
| **jsonwebtoken**       | Autentikasi menggunakan JWT    |

---

## 🧩 Cara Menjalankan Proyek

### Install Dependencies

cmd
npm install

### Konfigurasi Environment

Buat file `.env` di root folder, lalu isi seperti ini:
env
DATABASE_URL="mysql://root@localhost:3306/ukl"

### Generate Prisma Client dan Migrate

cmd
npx prisma generate
npx prisma migrate dev

### Jalankan Server

cmd
npm run dev

---

## 🧾 Struktur Database (Model Prisma)

prisma
model User {
id Int @id @default(autoincrement())
name String
username String @unique
password String
role String? @default("Siswa")
presensi Presensi[]
}

model Presensi {
id Int @id @default(autoincrement())
userID Int
date DateTime @db.Date
time DateTime @db.Time(0)
status Status
user User @relation(fields: [userID], references: [id])
}

enum Status {
Hadir
Izin
Sakit
Alpha
}

---

## 🧪 Contoh Endpoint API

### ➕ Tambah User

**POST** `/user/add`
{
"name": "Budi",
"username": "budi123",
"password": "12345"
}

### 🔍 Cari User

**GET** `/user/find`
{
"name": "Budi"
}

### ✏️ Update User

**PUT** `/user/update/1`
{
"name": "Budi Santoso",
"username": "budi123",
"password": "123456"
}

---

### 🕒 Isi Kehadiran

**POST** `/attendance/fill`
{
"userID": 1,
"status": "Hadir"
}

### 📅 Lihat Riwayat Kehadiran

**GET** `/attendance/history/1`

**Contoh Output:**

{
"Message": "Showing Attendance History",
"Information": [
{
"date": "2025-11-04",
"time": "07:45:00",
"status": "Hadir"
}
]
}

---

### 📊 Analisis Kehadiran (Deep Analysis)

**POST** `/attendance/analysis`
json
{
"star_date": "2025-11-01",
"end_date": "2025-11-04",
"group_by": "Siswa"
}

**Contoh Output:**
json
{
"Message": "This is the result of a time period analysis Tue Nov 04 2025 07:00:00 GMT+0700 (Western Indonesia Time) - Tue Nov 04 2025 07:00:00 GMT+0700 (Western Indonesia Time)",
"Information": {
"analysis_period": {
"star_date": "2025-11-04T00:00:00.000Z",
"end_date": "2025-11-04T00:00:00.000Z"
},
"grouped_analysis": {
"group": "Siswa",
"total_users": 1,
"attendance_rate": [
{
"Status": "Hadir",
"Precentage": "100.00"
}
],
"total_attendance": [
{
"Hadir": 1
}
]
}
}
}

---

## 📸 Screenshot Hasil Program

Tambahkan tangkapan layar dari hasil uji API kamu di Postman.  
Contoh:

addUser
![Postman Result](./screenshoot/Add_User.png)
UpdateByID
![Postman Result](./screenshoot/User_UpdateById.png)
FindByID
![Postman Result](./screenshoot/User_findByID.png)
LogIn
![Postman Result](./screenshoot/Auth_Login.png)
CheckIn
![Postman Result](./screenshoot/Attendance_checkin.png)
History
![Postman Result](./screenshoot/Attendance_history.png)
Sumarry
![Postman Result](./screenshoot/Attendance_sumarry.png)
Analysis
![Postman Result](./screenshoot/Attendance_analysis.png)

---

## 🧠 Penjelasan Singkat

Program ini bertujuan untuk memudahkan pencatatan dan analisis kehadiran pengguna.

1. **Data User** disimpan di tabel `User` dengan field `id`, `name`, `username`, dan `password`.
2. **Data Presensi** disimpan di tabel `Presensi` dengan `date`, `time`, `status`, dan `userID`.
3. Data diproses menggunakan **Prisma ORM** agar query lebih aman dan efisien.
4. Analisis kehadiran dihitung berdasarkan rentang waktu (tanggal awal–akhir) dan role pengguna (`Siswa`, `Guru`, dll).

---

## 📁 Struktur Folder Proyek

```plaintext
attendance-api/
│
├── prisma/
│   └── schema.prisma
│
├── src/
│   ├── controllers/
│   │   ├── userController.js
│   │   └── attendanceController.js
│   ├── routes/
│   │   ├── userRoute.js
│   │   └── attendanceRoute.js
│   └── index.js
│
├── .env
├── package.json
├── README.md
└── node_modules/
```

---

## 👨‍💻 Pembuat

**Nama:** _[Mahardika Arfuri]_  
**Kelas:** _[XI RPL 3]_  
**Tanggal:** _4 November 2025_  
**Proyek:** Latihan UKL 2025

---
