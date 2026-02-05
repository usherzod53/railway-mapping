# 🚀 Tezkor Ishga Tushirish

## Usul 1: Docker bilan (Oson)

```bash
# Loyihani clone qiling
cd railway-mapping

# Docker Compose bilan ishga tushirish
docker-compose up -d

# Brauzerda oching
http://localhost:3000
```

Hammasi tayyor! Database avtomatik yaratiladi va migration ishga tushadi.

## Usul 2: Manual o'rnatish

### 1. PostgreSQL o'rnatish va sozlash

```bash
# PostgreSQL va PostGIS o'rnatish
sudo apt install postgresql postgresql-contrib postgis

# PostgreSQL ishga tushirish
sudo service postgresql start

# Database yaratish
sudo -u postgres psql -c "CREATE DATABASE railway_db;"
sudo -u postgres psql -d railway_db -c "CREATE EXTENSION postgis;"

# Migration ishga tushirish
sudo -u postgres psql -d railway_db -f database/migration.sql
```

### 2. Backend ishga tushirish

```bash
cd backend

# Dependencies
npm install

# .env faylni tekshiring
cat .env

# Ishga tushirish
npm run start:dev
```

### 3. Frontend ishga tushirish

```bash
# Yangi terminal oching
cd frontend

# Dependencies
npm install

# Ishga tushirish
npm run dev
```

### 4. Brauzerda ochish

```
http://localhost:3000
```

## ✅ Tekshirish

### Backend ishlayaptimi?

```bash
curl http://localhost:3001/api/railway-lines
```

### Database connection?

```bash
sudo -u postgres psql -d railway_db -c "SELECT COUNT(*) FROM railway_line;"
```

## 🎯 Birinchi liniyani yaratish

1. Xaritani oching: http://localhost:3000
2. O'ng tomondagi polyline (✏️) tugmasini bosing
3. Xaritada 2-3 nuqta belgilang
4. Oxirgi nuqtaga ikki marta bosing
5. Formani to'ldiring:
   - Nomi: "Test Line"
   - Turi: "Asosiy yo'l"
6. "Saqlash" tugmasini bosing

## 🔧 Muammolarni hal qilish

### PostgreSQL ishlamayapti

```bash
sudo service postgresql status
sudo service postgresql start
```

### Port band

```bash
# 3001 port band bo'lsa
sudo lsof -i :3001
# Processni to'xtatish
kill -9 PID

# 3000 port band bo'lsa
sudo lsof -i :3000
kill -9 PID
```

### Database yaratishda xatolik

```bash
# PostgreSQL parolni so'rayapti bo'lsa
sudo -u postgres psql

# Ichida
ALTER USER postgres PASSWORD 'postgres';
\q
```

### Dependencies o'rnatilmayapti

```bash
# Cache tozalash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 📱 Mobil qurilmalarda test qilish

```bash
# Frontend vite.config.js ni o'zgartiring
server: {
  host: '0.0.0.0',  // Qo'shing
  port: 3000,
  ...
}

# IP manzilni aniqlang
ip addr show

# Mobilda ochish
http://YOUR_IP:3000
```

## 🎨 Qo'shimcha sozlamalar

### Uzbek tilini to'liq qo'llash

Frontend/src/App.jsx da barcha matnlarni o'zgartirishingiz mumkin.

### Xarita markazini o'zgartirish

```javascript
// App.jsx
const uzbekistanCenter = [41.2995, 69.2401]; // Toshkent
// Yoki
const uzbekistanCenter = [39.6542, 66.9597]; // Samarqand
```

### Line ranglarini o'zgartirish

```javascript
// App.jsx
pathOptions={{ 
  color: '#D32F2F',  // Qizil
  weight: 4,
  opacity: 0.8
}}
```

## 📊 Production uchun tayyorlash

### Backend

```bash
cd backend
npm run build
npm run start:prod
```

### Frontend

```bash
cd frontend
npm run build
# dist/ papkasini serverga deploy qiling
```

### Environment Variables

Production uchun `.env` faylini to'g'ri sozlang:

```env
DB_HOST=your-production-host
DB_PORT=5432
DB_USERNAME=your-username
DB_PASSWORD=strong-password
DB_DATABASE=railway_db
PORT=3001
NODE_ENV=production
```

## 🔐 Security

Production da quyidagilarni amalga oshiring:

1. PostgreSQL parolni o'zgartiring
2. CORS sozlamalarini cheklang
3. HTTPS ishlatilsin
4. Rate limiting qo'shing
5. Input validation tekshiring

Omad! 🚂
