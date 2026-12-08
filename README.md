# 180_API_Deployment

REST API Komik dengan autentikasi JWT menggunakan **Express.js**, **Sequelize**, dan **PostgreSQL (Supabase)**, yang di-deploy ke **Vercel**.

| | |
|---|---|
| **Nama** | Wildhan Valerian |
| **NIM** | 20240140180 |
| **Praktikum** | Pemrograman Web Service – API Deployment |
| **Live URL** | https://180-api-deployment.vercel.app/api/komik |

---

## Teknologi

- Node.js + Express.js
- Sequelize ORM + `pg` + `pg-hstore`
- PostgreSQL (Supabase, region Singapore)
- JSON Web Token (`jsonwebtoken`) + `bcrypt`
- Vercel (deployment)

## Struktur Project

```
├── config/
│   ├── config.js          # konfigurasi development & production (POSTGRES_URL + SSL)
│   └── db.js              # autentikasi & sinkronisasi database
├── controllers/
│   ├── komikController.js
│   └── userController.js
├── middleware/
│   └── authMiddleware.js  # verifikasi token JWT
├── models/
│   ├── index.js           # inisialisasi Sequelize (dukungan POSTGRES_URL)
│   ├── komik.js
│   └── user.js
├── routes/
│   └── api.js
└── index.js               # Express app (di-export untuk Vercel)
```

## Endpoint API

Base URL: `https://180-api-deployment.vercel.app/api`

| Method | Endpoint | Auth | Keterangan |
|---|---|:---:|---|
| POST | `/register` | – | Registrasi user |
| POST | `/login` | – | Login & mendapatkan token |
| GET | `/komik` | – | Menampilkan semua komik |
| GET | `/komik/:id` | – | Menampilkan komik berdasarkan id |
| POST | `/komik` | ✅ | Menambah komik |
| PUT | `/komik/:id` | ✅ | Mengubah komik |
| DELETE | `/komik/:id` | ✅ | Menghapus komik |

Endpoint bertanda ✅ membutuhkan header `Authorization: Bearer <token>`.

## Environment Variables

| Key | Keterangan |
|---|---|
| `POSTGRES_URL` | Connection string database dari Supabase |
| `JWT_SECRET` | Secret key untuk menandatangani token |
| `JWT_EXPIRES` | Masa berlaku token (contoh: `1d`) |

## Menjalankan di Lokal

```bash
npm install
# buat file .env berisi DB_USER, DB_PASS, DB_NAME, DB_HOST, DB_PORT, DB_DIALECT, JWT_SECRET, JWT_EXPIRES, PORT
node index.js
```

---

## Langkah Deployment

### 1. Membuat Database Supabase di Vercel Storage

Database Supabase (`supabase-indigo-park`) dibuat melalui menu **Storage** dengan region **Singapore**.

<img width="1920" height="1080" alt="Vercel Storage - Supabase" src="https://github.com/user-attachments/assets/01add915-9b1f-42b3-8a47-3c25a03b725e" />

### 2. Import Repository dari GitHub

Repository `180_API_Deployment` dipilih lalu klik **Import**.

<img width="1920" height="1080" alt="Import Git Repository" src="https://github.com/user-attachments/assets/d6c0f10a-554d-4df5-8cc1-64156a0d7749" />

### 3. Konfigurasi Project

Application Preset **Express**, Root Directory `./`, lalu isi Environment Variables `POSTGRES_URL`, `JWT_SECRET`, dan `JWT_EXPIRES`.

<img width="1920" height="1080" alt="New Project Configuration" src="https://github.com/user-attachments/assets/59965b39-d6e8-4ec3-8eac-6f9c64a27329" />

### 4. Deploy Berhasil

<img width="1920" height="1080" alt="Deployed to Production" src="https://github.com/user-attachments/assets/d3ade126-09d0-4722-bd04-905f36ab85bb" />

### 5. Production Deployment (Status Ready)

<img width="1920" height="1080" alt="Production Deployment Overview" src="https://github.com/user-attachments/assets/8ec5d0ef-42f8-4ef2-82b3-cecc01ee3973" />

---

## Pengujian dengan Postman

### Register — `POST /api/register` → `201 Created`

<img width="1920" height="1080" alt="Register" src="https://github.com/user-attachments/assets/571c7a6f-c0b2-4c46-94d6-4048a421b50c" />

### Login — `POST /api/login` → `200 OK`

<img width="1920" height="1080" alt="Login" src="https://github.com/user-attachments/assets/c0d84b0e-ab7c-40c1-b326-7a8f018ffd2d" />

### Tambah Komik — `POST /api/komik` (Bearer Token) → `201 Created`

<img width="1920" height="1080" alt="Create Komik" src="https://github.com/user-attachments/assets/8ad2fbbd-8d14-4779-9b02-0b105eaf89d6" />

### Lihat Semua Komik — `GET /api/komik` → `200 OK`

<img width="1920" height="1080" alt="Get All Komik" src="https://github.com/user-attachments/assets/21519ce0-8161-405b-bc9f-0867ec2048af" />
