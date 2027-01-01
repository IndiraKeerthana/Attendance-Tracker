# Student Attendance System (MVP)

A local learning project with React (Vite), Tailwind CSS, Express, Node.js, and a JSON-backed data store. Faculty can mark attendance and view reports; students can sign in and view their own attendance and timetable.

## Local setup

Use Node.js 22 or newer. Launch the backend and frontend in separate terminals.

```bash
cd server
npm ci
cp .env.example .env
```

Set a private random `JWT_SECRET` of at least 32 characters in the untracked `.env` file. Generate one locally with:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Start the API:

```bash
npm start
```

The server listens on `127.0.0.1:5000` by default. From the repository root in a second terminal:

```bash
cd client
npm ci
npm run dev
```

Open `http://localhost:5173`. Use the existing local demo credentials; they are intentionally not repeated here. The data store is local JSON, not MongoDB.

To deliberately reset a disposable demo store, configure `DEMO_FACULTY_PASSWORD` in `server/.env` (at least 12 characters) and run `npm run seed`. **Seeding resets existing demo data.** Do not run it against data you want to retain.

## Security and limitations

- Faculty and student routes require role-specific signed JWTs; the server refuses to start without a private signing secret.
- API responses explicitly omit stored student credentials, including nested attendance records.
- Existing demo data and seed fixtures are retained. Some legacy student passwords remain plaintext. Public Git history and existing committed data may still expose demo credentials.
- Use synthetic records only. Do not reuse real passwords, import personal information, or deploy this demo publicly. A proper credential migration, data removal, database-backed access controls, and a security review are required before production use.

## Tests

```bash
cd server
npm test
```

The regression tests use synthetic records to confirm response redaction and token-secret validation.

## API overview

- `POST /faculty/login` — faculty sign-in
- `POST /student/login` — student sign-in
- `GET /students` and `GET /students/:id` — faculty student directory
- `POST /attendance` and `GET /attendance` — faculty attendance
- `GET /attendance/:studentId` — faculty attendance history
- `GET /student/me`, `GET /student/history`, `GET /student/timetable` — student-specific views
