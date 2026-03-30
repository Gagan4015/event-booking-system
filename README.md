# Event Booking System (Node.js + MySQL)

A mini backend system to manage events and ticket bookings, built using Node.js, Express, and MySQL.

---

## Features

- Create and list events
- Book tickets with unique booking code
- Prevent overbooking using transactions
- Get user bookings
- Mark event attendance
- API documentation using Swagger

---

## Tech Stack

- Node.js
- Express.js
- MySQL
- Swagger (OpenAPI)

---

## Setup Instructions

### 1. Clone Repository

```bash
git clone <your-repo-link>
cd event-booking-system
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Setup MySQL Database

Create database:

```sql
CREATE DATABASE event_booking;
```

Run tables:

```sql

USE event_booking;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE
);

CREATE TABLE events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  date DATETIME,
  total_capacity INT,
  remaining_tickets INT
);

CREATE TABLE bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT,
  event_id INT,
  booking_date DATETIME,
  booking_code VARCHAR(50) UNIQUE,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);

CREATE TABLE attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  booking_code VARCHAR(50),
  entry_time DATETIME
);

INSERT INTO users (name, email)
VALUES ("Gagan", "gagan@test.com");

```

---

### 4. Configure Environment Variables

Create `.env` file:

```
DB_PASS=your_password
PORT=3000
```

---

### 5. Run Server

```bash
node server.js
```

---

## API Endpoints

### Events

- `GET /api/events` → Get all events
- `POST /api/events` → Create event

### Bookings

- `POST /api/bookings` → Book ticket

### Users

- `GET /api/users/:id/bookings` → Get user bookings

### Attendance

- `POST /api/events/:id/attendance` → Mark attendance

---

## API Documentation

Swagger UI available at:

```
http://localhost:3000/api-docs
```

---

## ⚡ Key Highlights

- Implemented **SQL transactions** to handle race conditions
- Used **row-level locking (FOR UPDATE)** to prevent overbooking
- Clean folder structure (routes, controllers, db)
- Proper error handling and validation

---

## Project Structure

```
event-booking-system/
│── controllers/
│── routes/
│── db/
│── index.js
│── swagger.yaml
│── README.md
│── package.json
│
├── database/
│   └── schema.sql
│
├── postman/
│   └── collection.json
```

## Additional Files

- Database schema: `database/schema.sql`
- Postman collection: `postman/collection.json`

---
