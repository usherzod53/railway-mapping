# 🚂 O'zbekiston Temir Yo'l Xaritasi

O'zbekiston temir yo'l tarmog'ini xaritada belgilash va boshqarish tizimi.

## 📋 Texnologiyalar

### Backend
- **NestJS** - Node.js framework
- **TypeORM** - ORM kutubxonasi
- **PostgreSQL** - Ma'lumotlar bazasi
- **PostGIS** - Geografik ma'lumotlar uchun extension

### Frontend
- **React** - UI kutubxonasi
- **Vite** - Build tool
- **Leaflet** - Xarita kutubxonasi
- **Leaflet.draw** - Xaritada chizish uchun
- **Axios** - HTTP client

## 🚀 O'rnatish

### 1. PostgreSQL va PostGIS o'rnatish

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib postgis

# macOS (Homebrew)
brew install postgresql postgis

# Windows
# PostgreSQL ni https://www.postgresql.org/download/ dan yuklab oling
```

### 2. Ma'lumotlar bazasini yaratish

```bash
# PostgreSQL ga kirish
sudo -u postgres psql

# Database yaratish
CREATE DATABASE railway_db;

# Database ga ulanish
\c railway_db

# PostGIS extension yoqish
CREATE EXTENSION postgis;

# Chiqish
\q
```

### 3. Migration ishga tushirish

```bash
psql -U postgres -d railway_db -f database/migration.sql
```

### 4. Backend o'rnatish

```bash
cd backend

# Dependencies o'rnatish
npm install

# .env faylni sozlash (allaqachon mavjud)
# DB_HOST, DB_PORT, DB_USERNAME, DB_PASSWORD, DB_DATABASE

# Backend ishga tushirish
npm run start:dev
```

Backend http://localhost:3001 da ishga tushadi.

### 5. Frontend o'rnatish

```bash
cd frontend

# Dependencies o'rnatish
npm install

# Frontend ishga tushirish
npm run dev
```

Frontend http://localhost:3000 da ishga tushadi.

## 📖 Qanday ishlatiladi

### 1. Temir yo'l liniyasini belgilash

1. Brauzerda http://localhost:3000 ni oching
2. O'ng tomondagi polyline (✏️) tugmasini bosing
3. Xaritada temir yo'l yo'nalishini belgilab chiqing
4. Tugallash uchun oxirgi nuqtaga ikki marta bosing
5. Formada liniya nomi va turini kiriting
6. "Saqlash" tugmasini bosing

### 2. Mavjud liniyalarni ko'rish

- Xaritada ko'k rangdagi chiziqlar - saqlangan temir yo'l liniylari
- Chiziqqa bosib qo'shimcha ma'lumotlarni ko'rish mumkin

### 3. Liniyani o'chirish

1. Liniyaga bosing
2. Popup oynada "O'chirish" tugmasini bosing
3. Tasdiqlang

### 4. Liniyani tahrirlash

1. O'ng tomondagi edit (✎) tugmasini bosing
2. Liniyani tanlang va tahrirlang
3. "Save" tugmasini bosing

## 🗂️ Loyiha strukturi

```
railway-mapping/
├── backend/
│   ├── src/
│   │   ├── controllers/      # API controllers
│   │   ├── dto/              # Data transfer objects
│   │   ├── entities/         # Database entities
│   │   ├── modules/          # NestJS modules
│   │   ├── services/         # Business logic
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   ├── tsconfig.json
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── services/         # API services
│   │   ├── App.jsx          # Main component
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── database/
│   └── migration.sql         # Database schema
└── README.md
```

## 🔌 API Endpoints

### Railway Lines

- `GET /api/railway-lines` - Barcha liniyalarni olish
- `GET /api/railway-lines?bounds=minLat,minLng,maxLat,maxLng` - Bounds ichidagi liniyalar
- `GET /api/railway-lines/:id` - Bitta liniyani olish
- `POST /api/railway-lines` - Yangi liniya yaratish
- `PUT /api/railway-lines/:id` - Liniyani yangilash
- `DELETE /api/railway-lines/:id` - Liniyani o'chirish

### Request body (POST/PUT)

```json
{
  "coordinates": [
    { "lat": 41.2995, "lng": 69.2401 },
    { "lat": 41.3500, "lng": 69.3000 }
  ],
  "name": "Toshkent-Samarqand",
  "line_type": "main",
  "description": "Asosiy yo'nalish"
}
```

## 🔧 Sozlamalar

### Backend (.env)

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=railway_db
PORT=3001
```

### Frontend (vite.config.js)

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': 'http://localhost:3001'
  }
}
```

## 📊 Database Schema

### railway_line table

| Column      | Type                        | Description              |
|-------------|-----------------------------|--------------------------|
| id          | BIGSERIAL                   | Primary key              |
| geom        | GEOGRAPHY(LINESTRING, 4326) | Geographic line          |
| name        | VARCHAR(255)                | Line name                |
| line_type   | VARCHAR(100)                | Type: main/branch/etc    |
| description | TEXT                        | Additional info          |
| created_at  | TIMESTAMP                   | Creation timestamp       |

## 🎨 Xususiyatlar

✅ Xaritada interaktiv chizish
✅ PostGIS LINESTRING formatida saqlash
✅ Real-time ko'rsatish
✅ CRUD operatsiyalari
✅ Responsive dizayn
✅ Ma'lumotlar validatsiyasi
✅ Spatial indexing (tez qidiruv)

## 🐛 Debugging

### Backend logs

```bash
cd backend
npm run start:dev
# Loglar terminalda ko'rinadi
```

### Database ma'lumotlarini tekshirish

```bash
psql -U postgres -d railway_db

# Barcha liniyalar
SELECT id, name, ST_AsText(geom::geometry) FROM railway_line;

# Liniyalar soni
SELECT COUNT(*) FROM railway_line;
```

## 📝 Qo'shimcha

- Har bir liniya SRID=4326 (WGS84) koordinatalar sistemasida saqlanadi
- Spatial index orqali tez qidiruv ta'minlangan
- Draw tool orqali edit va delete qilish mumkin
- Barcha API'lar CORS enabled

## 🤝 Yordam

Agar muammo yoki savol bo'lsa:

1. Backend ishga tushmayapti? -> .env faylni va database connectionni tekshiring
2. Frontend xaritani ko'rsatmayapti? -> Leaflet CSS yuklanganini tekshiring
3. Save ishlamayapti? -> Browser console va backend logsni tekshiring

## 📄 License

MIT License
