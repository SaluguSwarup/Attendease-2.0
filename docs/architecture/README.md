AttendEase IoT Integration Notes (Future Version)
Objective

The goal of the IoT layer is not to replace the attendance system.

The attendance system should already work through the web.

The IoT layer only strengthens authentication, classroom verification, and attendance integrity.

The backend business logic should remain almost unchanged.

Core Philosophy

Separate the system into independent responsibilities.

Authentication

Purpose:

Identify the student.

Possible implementation:

Email + Roll Number
Daily JWT
Cookie-based authentication

This module should know nothing about classrooms or ESP32 devices.

Attendance

Purpose:

Determine whether attendance can be marked.

Checks include:

Student authenticated
Session active
Student enrolled
Attendance not already marked

Attendance should not know how authentication is implemented.

IoT Layer

Purpose:

Verify that the attendance request originates from the correct classroom infrastructure.

This layer should be pluggable into the existing backend without redesigning the attendance module.

Daily Authentication Concept

Instead of issuing unlimited JWTs:

Business rule:

Student receives exactly one JWT for the day.
JWT expires after approximately 8 hours.
Student cannot generate another JWT on the same day.
The same JWT is reused throughout the day for:
Attendance
Analytics
Student dashboard

This is a business rule, not a JWT limitation.

The database should enforce this.

Possible future model:

StudentDailySession

studentId

date

jwtId

expiresAt

Unique constraint:

(studentId, date)
Cookie Storage

JWT should be stored in a secure cookie.

Advantages:

Browser automatically sends it.
Student doesn't manually manage tokens.
Works across multiple ESP32 Wi-Fi connections.
Student authenticates only once each day.
Lecture Hall Model

Future physical infrastructure:

Each lecture hall permanently owns one ESP32.

Example:

Lecture Hall

↓

ESP32

The ESP32 is a hardware asset.

The lecture hall is an academic location.

These are separate concepts.

ESP32 Responsibilities

ESP32 should remain as simple as possible.

Responsibilities:

Host Wi-Fi / Captive Portal
Accept attendance requests
Forward requests to backend
Identify itself to backend

ESP32 should not know:

Professor
Course
Student
Session
Timetable

These belong in PostgreSQL.

Backend Responsibilities

The backend should derive academic information.

Given:

ESP32 identity

Backend determines:

Lecture Hall
Active Session
Professor
Course
Class
Time Slot

Firmware should never need updating because a timetable changes.

Attendance Session

Professor creates a session.

Backend stores:

Professor
Class
Lecture Hall
Start Time
End Time
Active Status

Future IoT version:

ESP32 becomes associated with the active session through the backend.

Security Layers

Final IoT version should have multiple independent checks.

Layer 1

Student Authentication

JWT

Layer 2

ESP32 Authentication

Trusted hardware identity

Layer 3

Attendance Validation

Active session
Student enrolled
Attendance not already marked

Layer 4

Network Validation

Possible future checks:

DHCP IP uniqueness
Session-based IP restrictions

Each layer should remain independent.

Browser Trust Model

Important principle:

Never trust the browser.

The browser can modify:

URL
Request body
Headers
Query parameters

The backend should never rely on values supplied by the client when they determine classroom identity.

ESP32 Authentication (Future Research)

Several possible approaches were discussed.

Option 1

ESP32 forwards requests with a hardware identifier.

Needs backend verification.

Option 2

ESP32 has a device secret.

Each forwarded request is signed.

Backend verifies signature.

Option 3

Per-session secret shared only between backend and ESP32.

Browser never knows this secret.

Further evaluation required after V1.

API Evolution

Current Version (Web)

Student

↓

React

↓

Express

↓

Attendance Service

Future Version (IoT)

Student

↓

ESP32

↓

Express

↓

Attendance Service

The Attendance Service should remain almost identical.

Only the request source changes.