# StyleSync Appointment Booking Application

StyleSync is a modern, lightweight web application built for hair salons to manage provider schedules, track analytics, and allow customers to dynamically book appointments.

## Running the Application

### Prerequisites
- **Node.js & npm** (for the React frontend)
- **Java 21** (for the Spring Boot backend) — *Ensure your `JAVA_HOME` environment variable points directly to your JDK root folder (e.g., `C:\Program Files\Java\jdk-21`).*

### 1. Start the Backend API
The backend is a Spring Boot application using an H2 in-memory database. It handles slot generation and auto-seeds the database on startup.
1. Open a terminal and navigate to the `/backend` directory.
2. Execute the Maven wrapper to boot the server:
   ```bash
   ./mvnw spring-boot:run
   ```
3. The API will successfully start on `http://localhost:8080`.

### 2. Start the Frontend App
The frontend is a Vite-powered React application stylized with Tailwind CSS.
1. Open a **new, separate terminal** and navigate to the `/frontend` directory.
2. Install the necessary node packages:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. You can now view the app in your browser at `http://localhost:5173`. The Provider Dashboard is located at `http://localhost:5173/provider`.

---

## Git + Email Plan

This project followed a strict, methodical implementation sequence:

- **Git Initialization**
  - `git init` → Initial commit with this README (start time documented).

- **Build Backend First**
  - Models (`Service`, `Staff`, `Schedule`, `Appointment`, `BookingSession`) 
  - → Repositories (Spring Data JPA) 
  - → Seed Data (Realistic appointments and past metrics injection) 
  - → Controllers (RESTful endpoints).

- **Build Frontend**
  - API Client (Axios configuration) 
  - → Customer Flow (`/`, `/book`, `/confirm`, `/success`) 
  - → Provider Flow (Authentic CRUD modals for Services and Staff Scheduling) 
  - → Dashboard (Analytics, Recharts, and Upcoming Widgets).

- **Finalization**
  - Final commit to version control locking in all code changes.
  - Email you with completion notice + available demo times.
