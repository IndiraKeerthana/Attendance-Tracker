# Student Attendance System (MVP)

A minimal full-stack attendance app: React (Vite) + Tailwind on the frontend,
Node/Express + MongoDB on the backend. Faculty logs in, marks attendance
for preloaded students, and views reports. No QR scanning, no student login —
by design, to keep the MVP shippable in a day.

## Folder structure

```
Attendance-System/
  server/     -> Express API + MongoDB models
  client/     -> React (Vite) + Tailwind frontend
```

## 1. Backend setup

```bash
cd server
npm install
cp .env.example .env
# edit .env if your MongoDB isn't running locally on the default port
```

Make sure MongoDB is running locally (or point MONGO_URI at Atlas).

Seed one faculty account + 10 students:

```bash
npm run seed
```

This creates:
- Faculty login: `faculty@college.edu` / `faculty123`
- 10 students with roll numbers 22CS001–22CS010

Start the API:

```bash
npm run dev     # nodemon, auto-restarts
# or
npm start
```

API runs at `http://localhost:5000`.

### Endpoints

| Method | Route                    | Auth | Description               |
|--------|---------------------------|------|----------------------------|
| POST   | /faculty/login            | No   | Faculty login, returns JWT |
| GET    | /students?search=         | Yes  | List/search students       |
| GET    | /students/:id             | Yes  | Get one student             |
| POST   | /attendance                | Yes  | Mark/update attendance      |
| GET    | /attendance?date=YYYY-MM-DD| Yes  | Report for a date           |
| GET    | /attendance/:studentId     | Yes  | Full history for a student  |

Send `Authorization: Bearer <token>` on protected routes (Postman: use the
token returned from `/faculty/login`).

## 2. Frontend setup

```bash
cd client
npm install
npm run dev
```

App runs at `http://localhost:5173`. Make sure the backend is running on
port 5000 (the frontend's `services/api.js` points there).

## 3. Using the app

1. Go to `http://localhost:5173`, click "Faculty Login".
2. Login with `faculty@college.edu` / `faculty123`.
3. Dashboard shows total students + today's present/absent counts.
4. "Students" shows the searchable student list.
5. "Mark Attendance" — pick a date, click Present/Absent per student
   (simulates scanning; upserts into MongoDB, so re-marking updates the record).
6. "Reports" — pick a date, see the attendance table + percentage, export CSV.

## What's intentionally out of scope for today

- QR code scanning (swap in a scanner lib + generate per-student QR codes later)
- Facial recognition
- Push notifications
- Advanced analytics beyond daily percentage
- Student-facing login (faculty marks attendance on students' behalf for now)

## Next steps if you have time

- Add student login + a read-only "my attendance" view
- Add QR generation per student + a scanner page
- Add monthly/branch-wise analytics
- Deploy: backend to Render/Railway, frontend to Vercel/Netlify, DB to Atlas
