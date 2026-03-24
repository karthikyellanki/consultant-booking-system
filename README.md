Consultant Booking System (Track E)
1. Track Chosen + Why

Track E — Booking time for consultant was chosen because it represents a clear, real-world booking flow with well-defined user actions. It allowed me to demonstrate API design, data persistence, frontend–backend integration, and production-minded validation within a limited time scope.

2. Features Implemented (Checklist)

 Create consultant availability slots

 List available (unbooked) slots

 Book a slot with user details

 Prevent double booking

 Booking confirmation flow

 Empty state handling

 Basic validation on forms

 Clean UI with basic styling

3. Tech Stack

Frontend

React (Vite)

Axios

Basic CSS

Backend

Node.js

Express.js

SQLite

4. How to Run Locally
Prerequisites

Node.js (v18+ recommended)

Backend
cd server
npm install
node index.js


Server runs at:

http://localhost:5000

Frontend
cd client
npm install
npm run dev


Frontend runs at:

http://localhost:5173

5. API Endpoints
Create Slot

POST /slots

{
  "date": "2025-12-22",
  "start_time": "10:00",
  "duration": 30
}

List Available Slots

GET /slots

Returns all slots where is_booked = 0.

Book Slot

POST /bookings

{
  "slot_id": 1,
  "name": "User Name",
  "email": "user@email.com"
}

6. Data Model
slots
Field	Type	Description
id	INTEGER (PK)	Slot ID
date	TEXT	Slot date
start_time	TEXT	Start time
duration	INTEGER	Duration in minutes
is_booked	INTEGER	Booking status
bookings
Field	Type	Description
id	INTEGER (PK)	Booking ID
slot_id	INTEGER (FK)	Linked slot
name	TEXT	User name
email	TEXT	User email
created_at	TEXT	Booking timestamp
7. AI Usage Log

AI tools used

ChatGPT

How AI helped

Scaffolding Express API structure

Suggesting SQLite schema design

Frontend component breakdown

Debugging Postman and Vite errors

Improving UI polish and validation logic

Example Prompt

“Design a simple REST API and database schema for a consultant booking system with slot creation and booking.”

Example Correction / Refactor

AI initially suggested booking without checking availability.
I added explicit slot availability checks (is_booked) and blocked double booking to ensure data consistency and correctness.

8. Trade-offs + Next Improvements

Trade-offs

No authentication implemented (kept scope minimal)

No time overlap validation between slots

No rescheduling or cancellation support

Next Improvements

Add user authentication (consultant vs customer)

Add slot overlap validation

Add booking cancellation and reschedule

Improve UI with calendar-based slot selection

Add pagination for large slot lists

9. Sample Data

Example slot creation:

{
  "date": "2025-12-23",
  "start_time": "11:00",
  "duration": 30
}

(Optional) Demo Video

A short demo video can be recorded showing:

Slot creation

Slot listing

Booking flow

Double booking prevention

✅ Status

This project implements a complete Fiverr-style booking MVP with clean architecture, persistence, validation, and a polished UI, suitable for rapid production evaluation.
<!-- Edited by Karthik -->
