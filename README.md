# CAREERUP — Professional Job Search Platform

Zamonaviy, professional ish qidirish va xodim yollash platformasi.

## 🚀 Tezkor boshlash

```bash
# 1. Paketlarni o'rnatish
npm install

# 2. Environment sozlash
cp .env.example .env

# 3. Ishga tushirish
npm run dev
```

Brauzerda: http://localhost:5173

## 🔑 Demo hisoblar

| Rol          | Email              | Parol   |
|--------------|--------------------|---------|
| Job Seeker   | seeker@demo.com    | demo123 |
| Employer     | employer@demo.com  | demo123 |
| Admin        | admin@demo.com     | demo123 |

## ✨ Hozirgi imkoniyatlar (Starter)

- ✅ Professional dizayn tizimi (ranglar, tipografiya, komponentlar)
- ✅ Dark / Light mode (LocalStorage)
- ✅ 3 til: O‘zbek, Русский, English (i18next)
- ✅ Responsive (Desktop / Tablet / Mobile)
- ✅ Bosh sahifa (Hero, Search, Categories, Featured Jobs, Companies, Stats, Testimonials)
- ✅ Ish o‘rinlari ro‘yxati + filterlar + qidiruv
- ✅ Ish batafsil sahifasi
- ✅ Kompaniyalar ro‘yxati
- ✅ Login / Register (Demo mode)
- ✅ Job Seeker / Employer / Admin Dashboard skeleton
- ✅ Protected routes
- ✅ Demo ma’lumotlar

## 📁 Struktura

```
src/
├── components/     # UI komponentlar
├── pages/          # Sahifalar
├── context/        # Theme & Auth
├── i18n/           # Tarjimalar
├── data/           # Demo data
├── styles/         # CSS variables
└── ...
```

## 🛠 Keyingi bosqichlar

1. Supabase ulash (`.env` ga kalitlarni qo‘ying, `VITE_DEMO_MODE=false`)
2. To‘liq Job Seeker funksiyalari (rezyume, arizalar)
3. Employer CRUD (ish e’lon qilish, nomzodlar)
4. Admin panel CRUD
5. Messaging, Notifications
6. PDF rezyume

## 📦 Texnologiyalar

- React 18 + Vite
- React Router DOM
- Lucide React
- Framer Motion (tayyor)
- Supabase (tayyor integratsiya uchun)
- i18next
- CSS Variables (dizayn tizimi)

## 📄 Litsenziya

MIT
