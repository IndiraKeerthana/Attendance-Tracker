# Student Attendance System (MVP)

A lightweight full-stack **Student Attendance Management System** built using **React (Vite)**, **Tailwind CSS**, **Node.js**, **Express.js**, and **MongoDB**.

This project was created as a simple MVP focused on helping faculty manage student attendance efficiently. Faculty members can log in, mark attendance for preloaded students, and generate attendance reports. The project intentionally keeps the scope small so it can be built, understood, and extended easily.

## Project Structure

```text
Attendance-System/
│
├── server/     # Express API + MongoDB models
└── client/     # React (Vite) + Tailwind frontend
```

---

# Backend Setup

```bash
cd server
npm install
cp .env.example .env
```

Update the `.env` file if your MongoDB instance is not running on the default local configuration.

Ensure MongoDB is running locally (or replace `MONGO_URI` with your MongoDB Atlas connection string).

### Seed Sample Data

```bash
npm run seed
```

This command creates:

* Faculty Account

  * Email: `faculty@college.edu`
  * Password: `faculty123`

* 10 Sample Students

  * Roll Numbers: `22CS001` – `22CS010`

### Start the Backend

```bash
npm run dev
```

or

```bash
npm start
```

The backend server runs on:

```text
http://localhost:5000
```

---

## API Endpoints

| Method | Route                         | Authentication | Description                  |
| ------ | ----------------------------- | -------------- | ---------------------------- |
| POST   | `/faculty/login`              | No             | Faculty login (returns JWT)  |
| GET    | `/students?search=`           | Yes            | List or search students      |
| GET    | `/students/:id`               | Yes            | Get student details          |
| POST   | `/attendance`                 | Yes            | Mark or update attendance    |
| GET    | `/attendance?date=YYYY-MM-DD` | Yes            | Attendance report for a date |
| GET    | `/attendance/:studentId`      | Yes            | Complete attendance history  |

Protected routes require:

```text
Authorization: Bearer <token>
```

Use the token returned from `/faculty/login`.

---

# Frontend Setup

```bash
cd client
npm install
npm run dev
```

The frontend runs on:

```text
http://localhost:5173
```

Ensure the backend is running on **port 5000**, since the frontend API configuration points to that server.

---

# Features

* Faculty authentication using JWT
* Student search functionality
* Mark students as Present or Absent
* Update attendance records for the same date
* Daily attendance reports
* Attendance percentage calculation
* CSV export support
* Responsive React frontend

---

# How to Use

1. Open `http://localhost:5173`
2. Select **Faculty Login**
3. Log in using:

```text
Email: faculty@college.edu
Password: faculty123
```

4. View the dashboard with:

   * Total students
   * Today's attendance summary

5. Open **Students** to search and view student records.

6. Go to **Mark Attendance**:

   * Select a date
   * Mark each student as Present or Absent
   * Existing records for the same day are updated automatically.

7. Open **Reports**:

   * Select a date
   * View attendance records
   * Check attendance percentage
   * Export the report as CSV

---

# Future Improvements

Some features intentionally left out of the MVP include:

* QR Code Attendance
* Student Login Portal
* Facial Recognition
* Push Notifications
* Advanced Analytics Dashboard

---

# Possible Enhancements

* Student login with personal attendance dashboard
* QR code generation and scanning
* Monthly and branch-wise attendance analytics
* Faculty management for multiple departments
* Deployment using:

  * **Frontend:** Vercel / Netlify
  * **Backend:** Render / Railway
  * **Database:** MongoDB Atlas

---

## Tech Stack

**Frontend**

* React (Vite)
* Tailwind CSS

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB

**Authentication**

* JWT (JSON Web Token)

---

## Author

**Indira Keerthana**

* GitHub: **[@IndiraKeerthana](https://github.com/IndiraKeerthana)**
* Passionate about Full-Stack Development, Backend Engineering, and building practical software solutions.

If you found this project useful or have suggestions for improvements, feel free to connect or contribute!

