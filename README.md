# Academic Management System — Phase 1 (Foundation)

**Live:** <https://academic-management-system-xi.vercel.app>

**Part of my portfolio:** <https://portfolio-seven-dun-d8pz65t7l6.vercel.app>

Hii ni foundation ya mfumo: **Auth + Database schema + Admin/Teacher/Student
dashboards za msingi**. Phase zinazofuata (attendance, assignments, fees,
report cards, analytics) zitajengwa juu ya msingi huu.

## 1. Mahitaji

- Node.js 18+ 
- PostgreSQL database (unaweza kutumia [Neon](https://neon.tech) au
  [Supabase](https://supabase.com) bure kwa ajili ya majaribio, au Postgres
  ya local)

## 2. Kusanidi Project

```bash
# 1. Fungua folder ya project kisha install dependencies
npm install

# 2. Nakili .env.example kuwa .env na jaza DATABASE_URL + AUTH_SECRET
cp .env.example .env

# Tengeneza AUTH_SECRET:
openssl rand -base64 32

# 3. Tengeneza tables kwenye database (kutoka prisma/schema.prisma)
npx prisma migrate dev --name init

# 4. Weka data ya majaribio (admin/teacher/student accounts)
npm run prisma:seed

# 5. Anzisha development server
npm run dev
```

Fungua **http://localhost:3000** — utaelekezwa `/login`.

## 3. Akaunti za Majaribio (baada ya seed)

| Role | Email | Password |
|---|---|---|
| Admin | admin@shule.ac.tz | password123 |
| Teacher | teacher@shule.ac.tz | password123 |
| Student | student@shule.ac.tz | password123 |

## 4. Nini kipo tayari (Phase 1)

- ✅ Database schema kamili (users, students, teachers, classes, subjects,
  attendance, assignments, notes, exams, results, timetable, announcements,
  fees, report cards)
- ✅ Login yenye role-based authentication (NextAuth v5 + credentials)
- ✅ Middleware ya kulinda `/admin`, `/teacher`, `/student` kulingana na role
- ✅ Dashboard za msingi za Admin, Teacher, Student

## 5. Kinachofuata (Phase 2)

- Attendance module (kuweka na kuona)
- Assignment upload/submission (utahitaji storage — Cloudflare R2 au AWS S3)
- Notes upload/download
- CAT/Exam results entry

Tukiwa tayari, sema tu "twende Phase 2" na tutaanza na attendance module.

## 6. Muundo wa Folda

```
app/
  login/              -> Ukurasa wa kuingia
  admin/dashboard/     -> Admin Portal
  teacher/dashboard/  -> Teacher Portal
  student/dashboard/  -> Student Portal
  api/auth/           -> NextAuth API route
lib/
  db.ts               -> Prisma client
  auth.ts             -> NextAuth config
prisma/
  schema.prisma       -> Database schema
  seed.ts             -> Data ya majaribio
middleware.ts         -> RBAC route protection
```
